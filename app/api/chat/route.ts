import { NextRequest, NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { db } from "@/lib/db";
import { openai, buildSystemPrompt } from "@/lib/openai";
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

    // ── 5. Load full car inventory for system prompt injection ────────────────
    const cars: Car[] = await db.car.findMany({ orderBy: { createdAt: "asc" } });
    const carInventoryText = cars
      .map(
        (c) =>
          `- ID: ${c.id} | ${c.year} ${c.make} ${c.model} | PKR ${Number(c.price).toLocaleString()} | Status: ${c.status} | Image: ${c.imageUrls?.[0] ?? ""}`
      )
      .join("\n");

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
      model: "openrouter/free",
      messages: openaiMessages,
      temperature: 0.7,
      max_tokens: 1024,
    });

    const rawReply = completion.choices[0]?.message?.content ?? "Sorry, I could not generate a response.";

    // ── 8. Parse car JSON block from AI response ──────────────────────────────
    let referencedCars: CarData[] = [];
    let cleanReply = rawReply;

    const carsBlockMatch = rawReply.match(/```cars\n([\s\S]*?)```/);
    if (carsBlockMatch) {
      try {
        const parsedCars = JSON.parse(carsBlockMatch[1]) as CarData[];
        // Validate that referenced cars actually exist in our DB
        const validCarIds = new Set(cars.map((c) => c.id));
        referencedCars = parsedCars.filter((c) => validCarIds.has(c.id));
        // Enrich with full description from DB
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
      } catch {
        // Malformed JSON block — silently ignore
      }
      // Remove the cars block from the displayed reply text
      cleanReply = rawReply.replace(/```cars\n[\s\S]*?```/g, "").trim();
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
