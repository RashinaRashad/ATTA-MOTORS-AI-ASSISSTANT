import "dotenv/config";
import { retrieveRelevantInventory } from "./lib/rag";
import { buildSystemPrompt } from "./lib/openai";

async function testChatRagIntegration() {
  console.log("==================================================");
  console.log("  TESTING CHAT ROUTE RAG INTEGRATION & PROMPT     ");
  console.log("==================================================\n");

  const sampleMessages = [
    "Mujhe 70 Lakh key budget me koi achi sedan car chahiye",
    "Do you have Toyota Fortuner or big SUVs for offroading?",
  ];

  for (const message of sampleMessages) {
    console.log(`💬 USER MESSAGE: "${message}"`);

    const ragResult = await retrieveRelevantInventory(message, 3);
    console.log(`Vector DB Search Status: ${ragResult.isRagRetrieved ? "✅ SUCCESS" : "⚠️ FALLBACK"}`);
    console.log(`Matched Cars Count: ${ragResult.cars.length}`);

    const systemPrompt = buildSystemPrompt(ragResult.inventoryText);
    console.log("\nGenerated System Prompt Context snippet:");
    console.log(ragResult.inventoryText);
    console.log("--------------------------------------------------\n");
  }
}

testChatRagIntegration()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Chat RAG test error:", err);
    process.exit(1);
  });
