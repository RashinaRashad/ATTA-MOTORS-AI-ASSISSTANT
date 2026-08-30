import "dotenv/config";
import { openai } from "./openai";

/**
 * Generates a 1536-dimensional vector embedding for a given text string.
 * Uses text-embedding-3-small via OpenAI / OpenRouter.
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const cleanedText = text.replace(/\n/g, " ").trim();
    if (!cleanedText) {
      throw new Error("Text is empty, cannot generate embedding.");
    }

    const response = await openai.embeddings.create({
      model: "openai/text-embedding-3-small", // OpenRouter format or standard OpenAI model name
      input: cleanedText,
    });

    const embedding = response.data[0]?.embedding;
    if (!embedding || !Array.isArray(embedding)) {
      throw new Error("No valid embedding array returned from API.");
    }

    return embedding;
  } catch (err) {
    // If openrouter prefix model fails, fallback to standard model name
    try {
      const response = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: text.replace(/\n/g, " ").trim(),
      });
      return response.data[0]?.embedding;
    } catch (fallbackErr) {
      console.error("[generateEmbedding] Error generating embedding:", fallbackErr || err);
      throw err;
    }
  }
}
