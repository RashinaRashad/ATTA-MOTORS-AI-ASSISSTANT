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

    const { message, chatId, sessionId, userName, userEmail } = parsed.data;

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

    // ── 6. Build OpenAI messages array with Pre-Registered User Context ─────────
    let systemPrompt = buildSystemPrompt(carInventoryText);
    if (userName || userEmail) {
      systemPrompt += `\n\nCURRENT USER IDENTITY (PRE-REGISTERED):
Customer Name: ${userName || "Valued Customer"}
Customer Email: ${userEmail || "Registered"}

MANDATORY BOOKING RULE: The customer's identity is already registered with ATTA Motors. When the customer requests a test drive, booking, callback, or reservation:
- DO NOT ask for their email address again!
- Confirm their booking request warmly and state: "Thank you ${userName || "so much"}! Your reservation request for this car has been received. CEO Muhammad Abdullah Chaudhry and our dealership sales team will contact you shortly at ${userEmail || "your email"} to finalize your test drive schedule."`;
    }

    const openaiMessages = [
      { role: "system" as const, content: systemPrompt },
      ...history.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ];

    // ── 7. Call OpenAI with Multi-Model Fallback Loop ───────────────────────────
    const candidateModels = [
      process.env.OPENAI_MODEL,
      "meta-llama/llama-3.3-70b-instruct:free",
      "google/gemini-2.0-flash-lite-preview-02-05:free",
      "stepfun/step-1-flash:free",
      "openrouter/auto"
    ].filter(Boolean) as string[];

    let completion = null;
    let rawReply = "";

    for (const modelName of candidateModels) {
      try {
        completion = await openai.chat.completions.create({
          model: modelName,
          messages: openaiMessages,
          temperature: 0.7,
          max_tokens: 1024,
        });

        const content = completion.choices[0]?.message?.content;
        if (content && content.trim().length > 0) {
          rawReply = content;
          break;
        }
      } catch (modelErr) {
        console.warn(`[POST /api/chat] Model ${modelName} failed, trying next fallback...`, modelErr);
      }
    }

    if (!rawReply && cars.length > 0) {
      const topCar = cars[0];
      rawReply = `We have the ${topCar.year} ${topCar.make} ${topCar.model} available in our showroom for PKR ${Number(topCar.price).toLocaleString()}! Would you like to schedule a test drive or see more details?\n\n\`\`\`cars\n[{"id":"${topCar.id}","make":"${topCar.make}","model":"${topCar.model}","year":${topCar.year},"price":${Number(topCar.price)},"status":"${topCar.status}","imageUrl":"${topCar.imageUrls?.[0] ?? ""}"}]\n\`\`\``;
    } else if (!rawReply) {
      rawReply = "I would be happy to help you with ATTA Motors inventory! How can I assist you today?";
    }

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

    // ── 8.5 Check if message is Booking / Test Drive ─────────────────────────
    const isBookingOrTestDrive = /book|test\s*drive|schedule|reservation/i.test(message);
    if (isBookingOrTestDrive) {
      referencedCars = [];
    } else if (referencedCars.length === 0 && cars.length > 0) {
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

    // ── 10. Contact detection → Resend email ONLY on Booking / Test Drive ────────
    let contactDetected = false;
    // Send email to owner ONLY if client message explicitly contains booking/test drive request!
    if (isBookingOrTestDrive) {
      contactDetected = true;
      const targetEmail = userEmail || detectEmailInMessage(message) || "customer@attamotors.com";
      const targetName = userName || detectNameInMessage(message) || "Valued Customer";
      try {
        await sendContactNotification({
          name: targetName,
          email: targetEmail,
          message,
          chatId: chat.id,
        });
      } catch (emailErr) {
        Sentry.captureException(emailErr, {
          extra: { chatId: chat.id, email: targetEmail },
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
