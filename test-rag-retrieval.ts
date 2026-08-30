import "dotenv/config";
import { retrieveRelevantInventory } from "./lib/rag";

async function runTests() {
  console.log("==================================================");
  console.log("   RUNNING RAG VECTOR RETRIEVAL TEST SUITE        ");
  console.log("==================================================\n");

  const testQueries = [
    "I need a family sedan around 60 to 70 Lakhs budget",
    "Show me powerful 4x4 SUVs for off-roading",
    "Do you have any hybrid car with good fuel economy?",
    "Looking for an economical car under 50 Lakhs PKR",
  ];

  for (const query of testQueries) {
    console.log(`\n🔍 QUERY: "${query}"`);
    const result = await retrieveRelevantInventory(query, 3);
    console.log(`RAG Vector Status: ${result.isRagRetrieved ? "✅ RETRIEVED VIA VECTOR SEARCH" : "⚠️ FALLBACK"}`);
    console.log(`Matched Cars Count: ${result.cars.length}`);
    result.cars.forEach((car, i) => {
      console.log(`  ${i + 1}. [${car.year}] ${car.make} ${car.model} | PKR ${Number(car.price).toLocaleString()} | ${car.engine} ${car.fuelType}`);
    });
    console.log("--------------------------------------------------");
  }
}

runTests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Test failed:", err);
    process.exit(1);
  });
