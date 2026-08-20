const { Client } = require('pg');
const dotenv = require('dotenv');

// Load environment variables from .env
dotenv.config();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function run() {
  try {
    await client.connect();
    console.log("Connected to database.");

    await client.query(`DROP TABLE IF EXISTS atta_cars CASCADE;`);
    await client.query(`DROP TABLE IF EXISTS atta_messages CASCADE;`);
    await client.query(`DROP TABLE IF EXISTS atta_chats CASCADE;`);
    await client.query(`DROP TYPE IF EXISTS "CarStatus" CASCADE;`);
    await client.query(`DROP TYPE IF EXISTS "MessageRole" CASCADE;`);

    const sql = `
CREATE TYPE "MessageRole" AS ENUM ('user', 'assistant');
CREATE TYPE "CarStatus" AS ENUM ('available', 'sold', 'reserved');

CREATE TABLE IF NOT EXISTS "atta_chats" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_id" TEXT NOT NULL,
    "title" TEXT NOT NULL DEFAULT 'New Chat',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "atta_chats_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "atta_messages" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "chat_id" UUID NOT NULL,
    "role" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "atta_messages_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "atta_cars" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "make" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "status" "CarStatus" NOT NULL DEFAULT 'available',
    "description" TEXT NOT NULL,
    "mileage" INTEGER,
    "engine" TEXT,
    "transmission" TEXT,
    "color" TEXT,
    "fuelType" TEXT,
    "image_urls" TEXT[] NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "atta_cars_pkey" PRIMARY KEY ("id")
);

DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'atta_messages_chat_id_fkey'
  ) THEN
    ALTER TABLE "atta_messages" ADD CONSTRAINT "atta_messages_chat_id_fkey" FOREIGN KEY ("chat_id") REFERENCES "atta_chats"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "atta_chats_session_id_updated_at_idx" ON "atta_chats"("session_id", "updated_at" DESC);
CREATE INDEX IF NOT EXISTS "atta_messages_chat_id_created_at_idx" ON "atta_messages"("chat_id", "created_at");
    `;

    await client.query(sql);
    console.log("Tables created successfully using pg client!");
  } catch (error) {
    console.error("Error creating tables:", error);
  } finally {
    await client.end();
  }
}

run();
