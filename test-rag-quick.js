require('dotenv').config();
const { retrieveRelevantInventory } = require('./lib/rag');

async function test() {
  console.log("Testing RAG retrieval...");
  try {
    const res = await retrieveRelevantInventory("Looking for Toyota Corolla Grande or Civic under 70 Lakhs", 3);
    console.log("RAG Result Success!", res.isRagRetrieved ? "VECTOR SEARCH" : "FALLBACK");
    console.log("Inventory Text:");
    console.log(res.inventoryText);
  } catch (err) {
    console.error("RAG error:", err);
  }
}

test();
