const { Client } = require('pg');

const client = new Client({
  connectionString: 'postgresql://postgres.braewjvsomkasokbdsae:%40Chatbot2004@aws-0-ap-northeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true'
});

client.connect()
  .then(() => {
    return client.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
    `);
  })
  .then(res => {
    console.log("TABLES IN PUBLIC SCHEMA:");
    res.rows.forEach(row => console.log("- " + row.table_name));
    client.end();
  })
  .catch(err => {
    console.error("Database connection error:", err);
    client.end();
  });
