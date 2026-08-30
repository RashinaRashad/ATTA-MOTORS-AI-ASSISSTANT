const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

const url = process.env.DIRECT_URL || process.env.DATABASE_URL || "postgresql://postgres.braewjvsomkasokbdsae:%40Chatbot2004@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres";

async function executeSetup() {
  const client = new Client({
    connectionString: url,
    connectionTimeoutMillis: 10000,
  });

  try {
    await client.connect();
    console.log("Connected to Supabase PostgreSQL.");

    const sqlPath = path.join(__dirname, 'setup_vector.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    console.log("Executing setup_vector.sql...");
    await client.query(sql);
    console.log("pgvector extension and atta_car_embeddings table successfully created!");

    await client.end();
  } catch (err) {
    console.error("Error executing vector setup SQL:", err);
    process.exit(1);
  }
}

executeSetup();
