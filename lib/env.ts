import { z } from "zod";

// ─── Env validation ───────────────────────────────────────────────────────────
// Validates all required environment variables at startup.
// Call this once in your root layout or a server-only bootstrap file.

const envSchema = z.object({
  DATABASE_URL: z.string().url("DATABASE_URL must be a valid URL"),
  DIRECT_URL: z.string().url("DIRECT_URL must be a valid URL").optional(),
  OPENAI_API_KEY: z.string().min(1, "OPENAI_API_KEY is required"),
  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY is required"),
  RESEND_FROM_EMAIL: z
    .string()
    .email("RESEND_FROM_EMAIL must be a valid email")
    .default("notifications@attamotors.com"),
  RESEND_TO_EMAIL: z
    .string()
    .email("RESEND_TO_EMAIL must be a valid email")
    .default("sales@attamotors.com"),
  NEXT_PUBLIC_SENTRY_DSN: z.string().optional(),
  SENTRY_AUTH_TOKEN: z.string().optional(),
});

type Env = z.infer<typeof envSchema>;

function validateEnv(): Env {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    const formatted = result.error.format();
    console.error("❌ Invalid environment variables:\n", formatted);
    throw new Error("Invalid environment variables. Check the console for details.");
  }
  return result.data;
}

// Export the validated env — cached after first call
export const env = validateEnv();
