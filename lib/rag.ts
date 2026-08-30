import { Client } from "pg";
import { db } from "./db";
import { generateEmbedding } from "./embeddings";
import type { Car } from "./generated/prisma";

const url =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  "postgresql://postgres.braewjvsomkasokbdsae:%40Chatbot2004@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres";

export interface RagResult {
  cars: Car[];
  inventoryText: string;
  isRagRetrieved: boolean;
}

/**
 * Retrieves the top-K relevant vehicle listings matching the user's semantic query.
 * Includes smooth error handling fallback to ensure zero downtime.
 */
export async function retrieveRelevantInventory(
  userQuery: string,
  topK: number = 4
): Promise<RagResult> {
  let pgClient: Client | null = null;
  try {
    // 1. Generate vector embedding for user prompt
    const queryEmbedding = await generateEmbedding(userQuery);
    const vectorStr = `[${queryEmbedding.join(",")}]`;

    // 2. Perform vector cosine distance search in Supabase PostgreSQL
    pgClient = new Client({
      connectionString: url,
      connectionTimeoutMillis: 5000,
    });
    await pgClient.connect();

    const sqlQuery = `
      SELECT c.*, (e.embedding <=> $1::vector) AS distance
      FROM atta_car_embeddings e
      JOIN atta_cars c ON c.id = e.car_id
      ORDER BY e.embedding <=> $1::vector ASC
      LIMIT $2;
    `;

    const res = await pgClient.query(sqlQuery, [vectorStr, topK]);
    await pgClient.end();

    if (res.rows && res.rows.length > 0) {
      const cars: Car[] = res.rows.map((row: Record<string, any>) => ({
        id: row.id,
        make: row.make,
        model: row.model,
        year: row.year,
        price: row.price,
        status: row.status,
        description: row.description,
        mileage: row.mileage,
        engine: row.engine,
        transmission: row.transmission,
        color: row.color,
        fuelType: row.fuel_type || row.fuelType,
        imageUrls: row.image_urls || row.imageUrls,
        createdAt: row.created_at || row.createdAt,
        updatedAt: row.updated_at || row.updatedAt,
      }));

      const inventoryText = cars
        .map(
          (c) =>
            `- ID: ${c.id} | ${c.year} ${c.make} ${c.model} | PKR ${Number(c.price).toLocaleString()} | Engine: ${c.engine ?? "Standard"} | Trans: ${c.transmission ?? "Automatic"} | Fuel: ${c.fuelType ?? "Petrol"} | Status: ${c.status} | Image: ${c.imageUrls?.[0] ?? ""}`
        )
        .join("\n");

      return { cars, inventoryText, isRagRetrieved: true };
    }
  } catch (err) {
    if (pgClient) {
      await pgClient.end().catch(() => {});
    }
    console.warn(
      "[retrieveRelevantInventory] RAG vector retrieval notice:",
      err instanceof Error ? err.message : err
    );
  }

  // 3. Fallback: If vector retrieval fails or is unpopulated, return full DB inventory safely
  const fallbackCars: Car[] = await db.car.findMany({ orderBy: { createdAt: "asc" } });
  const fallbackText = fallbackCars
    .map(
      (c) =>
        `- ID: ${c.id} | ${c.year} ${c.make} ${c.model} | PKR ${Number(c.price).toLocaleString()} | Status: ${c.status} | Image: ${c.imageUrls?.[0] ?? ""}`
    )
    .join("\n");

  return { cars: fallbackCars, inventoryText: fallbackText, isRagRetrieved: false };
}
