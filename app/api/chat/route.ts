import { NextRequest, NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { db } from "@/lib/db";
import { openai, buildSystemPrompt } from "@/lib/openai";
import { retrieveRelevantInventory } from "@/lib/rag";
import { detectEmailInMessage, detectNameInMessage, sendContactNotification } from "@/lib/resend";
import { ChatRequestSchema, type CarData, type ChatResponse, type ApiError } from "@/lib/schemas";
import type { Car } from "@/lib/generated/prisma";

/**
 * @swagger
 * /api/chat:
 *   post:
 *     tags: [Chat]
 *     summary: Send a message and receive an AI response
 *     description: |
 *       Creates a new chat or continues an existing one. The AI response may include
 *       structured car data (rendered as cards on the frontend) and triggers a Resend
 *       email notification if the user shares their contact info.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ChatRequest'
 *     responses:
 *       200:
 *         description: AI response with optional car cards
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ChatResponse'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
export async function POST(req: NextRequest): Promise<NextResponse<ChatResponse | ApiError>> {
  try {
    // ── 1. Parse and validate request ──────────────────────────────────────────
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parsed = ChatRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues[0]?.message },
        { status: 400 }
      );
    }

    const { message, chatId, sessionId } = parsed.data;

    // ── 2. Get or create chat ─────────────────────────────────────────────────
    let chat;
    if (chatId) {
      chat = await db.chat.findUnique({ where: { id: chatId } });
      if (!chat) {
        return NextResponse.json({ error: "Chat not found" }, { status: 404 });
      }
    } else {
      // Auto-generate title from the first message (truncated to 50 chars)
      const title = message.length > 50 ? message.slice(0, 47) + "..." : message;
      chat = await db.chat.create({
        data: { sessionId, title },
      });
    }

    // ── 3. Save the user message ──────────────────────────────────────────────
    await db.message.create({
      data: { chatId: chat.id, role: "user", content: message },
    });

    // ── 4. Fetch conversation history (last 20 messages for context window) ──
    const history = await db.message.findMany({
      where: { chatId: chat.id },
      orderBy: { createdAt: "asc" },
      take: 20,
    });

    // ── 5. RAG Retrieval: Retrieve top matching cars via pgvector search ───────
    const { cars, inventoryText: carInventoryText } = await retrieveRelevantInventory(message, 4);

    // ── 6. Build OpenAI messages array ────────────────────────────────────────
    const openaiMessages = [
      { role: "system" as const, content: buildSystemPrompt(carInventoryText) },
      ...history.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ];

    // ── 7. Call OpenAI ────────────────────────────────────────────────────────
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "meta-llama/llama-3.3-70b-instruct:free",
      messages: openaiMessages,
      temperature: 0.7,
      max_tokens: 1024,
    });

    let rawReply = completion.choices[0]?.message?.content ?? "Sorry, I could not generate a response.";

    // ── 7.5. Clean out reasoning tags, <unk> tokens, safety flags & prompt leaks ─
    rawReply = rawReply
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .replace(/<unk>/gi, "")
      .replace(/^User Safety:\s*\w+\s*/gim, "")
      .replace(/^Response Safety:\s*\w+\s*/gim, "")
      .replace(/^Safety:\s*\w+\s*/gim, "")
      .replace(/User Safety:\s*\w+/gi, "")
      .replace(/Response Safety:\s*\w+/gi, "")
      .replace(/We need to respond showing[\s\S]*?\?/gi, "")
      .replace(/The spec: When mentioning[\s\S]*/gi, "")
      .trim();

    if (!rawReply) {
      rawReply = "I would be happy to help you with ATTA Motors inventory! How can I assist you today?";
    }

    // ── 8. Parse car JSON block from AI response ──────────────────────────────
    let referencedCars: CarData[] = [];
    let cleanReply = rawReply;

    const carsBlockMatch = rawReply.match(/```cars[\s\S]*?(```|$)/i);
    if (carsBlockMatch) {
      try {
        const jsonMatch = carsBlockMatch[0].match(/\[[\s\S]*?\]/);
        if (jsonMatch) {
          const parsedCars = JSON.parse(jsonMatch[0]) as CarData[];
          const validCarIds = new Set(cars.map((c) => c.id));
          referencedCars = parsedCars.filter((c) => validCarIds.has(c.id));
          referencedCars = referencedCars.map((refCar) => {
            const dbCar = cars.find((c) => c.id === refCar.id);
            return dbCar
              ? {
                  ...refCar,
                  description: dbCar.description,
                  price: Number(dbCar.price),
                  imageUrls: dbCar.imageUrls,
                }
              : refCar;
          });
        }
      } catch {
        // Malformed JSON block — silently ignore
      }
    }

    // Always strip ANY ```cars block (closed or unclosed) from displayed reply text
    cleanReply = rawReply
      .replace(/```cars[\s\S]*?(```|$)/gi, "")
      .replace(/```cars/gi, "")
      .trim();

    // ── 8.5 Check if message is Booking, Test Drive, or Email submission ─────
    const isBookingOrEmail =
      /book|test\s*drive|schedule|email|gmail|contact|reservation|share\s*your\s*email/i.test(message) ||
      Boolean(detectEmailInMessage(message));

    // CRITICAL REQUIREMENT: If the user is booking, requesting a test drive, or providing their email,
    // NEVER show car cards/pictures. Car cards should ONLY appear during car recommendations/search.
    if (isBookingOrEmail) {
      referencedCars = [];
    } else if (referencedCars.length === 0 && cars.length > 0) {
      // Fail-safe Fallback: Attach car cards ONLY when user is asking for car options/search
      const matchesText = cleanReply.toLowerCase();
      const mentionedCars = cars.filter(
        (c) =>
          matchesText.includes(c.make.toLowerCase()) ||
          matchesText.includes(c.model.toLowerCase()) ||
          matchesText.includes(c.id.toLowerCase())
      );

      if (mentionedCars.length > 0) {
        referencedCars = mentionedCars.slice(0, 4).map((dbCar) => ({
          id: dbCar.id,
          make: dbCar.make,
          model: dbCar.model,
          year: dbCar.year,
          price: Number(dbCar.price),
          status: dbCar.status,
          description: dbCar.description,
          imageUrls: dbCar.imageUrls,
          imageUrl: dbCar.imageUrls?.[0] ?? "",
        }));
      }
    }

    // ── 9. Save assistant message ─────────────────────────────────────────────
    const savedMessage = await db.message.create({
      data: { chatId: chat.id, role: "assistant", content: cleanReply },
    });

    // ── 10. Contact detection → Resend email ──────────────────────────────────
    let contactDetected = false;
    const detectedEmail = detectEmailInMessage(message);
    if (detectedEmail) {
      contactDetected = true;
      const detectedName = detectNameInMessage(message) ?? undefined;
      try {
        await sendContactNotification({
          name: detectedName,
          email: detectedEmail,
          message,
          chatId: chat.id,
        });
      } catch (emailErr) {
        // Email failure should NOT break the chat response — log to Sentry silently
        Sentry.captureException(emailErr, {
          extra: { chatId: chat.id, email: detectedEmail },
        });
      }
    }

    return NextResponse.json({
      chatId: chat.id,
      messageId: savedMessage.id,
      reply: cleanReply,
      cars: referencedCars,
      contactDetected,
    });
  } catch (err) {
    Sentry.captureException(err);
    console.error("[POST /api/chat] Error:", err);
    return NextResponse.json(
      { error: "Internal server error", details: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
