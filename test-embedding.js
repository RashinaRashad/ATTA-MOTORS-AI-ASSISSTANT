require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.PROJECT_OPENAI_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

async function test() {
  console.log("Testing OpenRouter embedding API call...");
  try {
    const res = await openai.embeddings.create({
      model: "openai/text-embedding-3-small",
      input: "Toyota Corolla Altis Grande 2022 white automatic",
    });
    console.log("SUCCESS! Embedding vector length:", res.data[0].embedding.length);
  } catch (err) {
    console.error("OpenRouter embedding error:", err);
  }
}

test();
