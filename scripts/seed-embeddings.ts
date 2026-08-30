import "dotenv/config";
import { Client } from "pg";
import { db } from "../lib/db";
import { generateEmbedding } from "../lib/embeddings";

const url =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  "postgresql://postgres.braewjvsomkasokbdsae:%40Chatbot2004@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres";

export async function seedCarEmbeddings() {
  console.log("Fetching car inventory from database...");
  const cars = await db.car.findMany({ orderBy: { createdAt: "asc" } });
  console.log(`Found ${cars.length} cars in inventory.`);

  if (cars.length === 0) {
    console.log("No cars found to seed embeddings.");
    return;
  }

  const pgClient = new Client({
    connectionString: url,
    connectionTimeoutMillis: 10000,
  });

  await pgClient.connect();
  console.log("Connected to PostgreSQL via pg client.");

  let seededCount = 0;
  for (const car of cars) {
    const priceNum = Number(car.price);
    const lakhs = (priceNum / 100000).toFixed(1);
    const crores = (priceNum / 10000000).toFixed(2);

    const carText = `Vehicle ID: ${car.id}
Title: ${car.year} ${car.make} ${car.model}
Price: PKR ${priceNum.toLocaleString()} (${lakhs} Lakhs / ${crores} Crores)
Category: ${car.make} ${car.model} ${car.transmission} ${car.fuelType}
Engine: ${car.engine ?? "Standard"} | Transmission: ${car.transmission ?? "Automatic"}
Mileage: ${car.mileage ? car.mileage + " km" : "Low mileage"} | Color: ${car.color ?? "Standard"} | Fuel: ${car.fuelType ?? "Petrol"}
Status: ${car.status}
Overview & Features: ${car.description}`;

    console.log(`Generating embedding for [${car.year}] ${car.make} ${car.model}...`);
    try {
      const embedding = await generateEmbedding(carText);
      const vectorStr = `[${embedding.join(",")}]`;

      await pgClient.query(
        `INSERT INTO atta_car_embeddings (car_id, content, embedding, updated_at)
         VALUES ($1, $2, $3::vector, NOW())
         ON CONFLICT (car_id) 
         DO UPDATE SET content = EXCLUDED.content, embedding = EXCLUDED.embedding, updated_at = NOW()`,
        [car.id, carText, vectorStr]
      );

      seededCount++;
      console.log(`Successfully stored vector embedding for ${car.make} ${car.model}`);
    } catch (err) {
      console.error(`Failed to process car ID ${car.id}:`, err);
    }
  }

  await pgClient.end();
  console.log(`\nRAG Seeding Complete! ${seededCount}/${cars.length} car embeddings generated and stored.`);
}

if (require.main === module) {
  seedCarEmbeddings()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Seeding error:", err);
      process.exit(1);
    });
}
