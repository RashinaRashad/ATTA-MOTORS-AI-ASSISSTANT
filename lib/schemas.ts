import { z } from "zod";

// ─── Request Schemas ───────────────────────────────────────────────────────────

export const ChatRequestSchema = z.object({
  message: z.string().min(1, "Message cannot be empty").max(2000, "Message too long"),
  chatId: z.string().uuid("Invalid chat ID format").optional(),
  sessionId: z.string().min(1, "Session ID is required"),
  userName: z.string().optional(),
  userEmail: z.string().optional(),
});

export type ChatRequest = z.infer<typeof ChatRequestSchema>;

// ─── Response Types ────────────────────────────────────────────────────────────

export interface CarData {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  status: "available" | "sold" | "reserved";
  imageUrl: string;
  description?: string;
}

export interface ChatResponse {
  chatId: string;
  messageId: string;
  reply: string;
  cars: CarData[];
  contactDetected: boolean;
}

export interface ApiError {
  error: string;
  details?: string;
}
