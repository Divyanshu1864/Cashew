const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});
// Fires every time a new client connects — good for debugging
pool.on("connect", (client) => {
  console.log(`[DB] New client connected (total: ${pool.totalCount})`);
});

// Catches errors on idle clients (network drops, DB restarts)
pool.on("error", (err, client) => {
  console.error("[DB] Unexpected error on idle client:", err.message);
  process.exit(-1);
});

const query = async (text, params) => {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    if (duration > 200) {
      console.warn(`[DB] Slow query (${duration}ms):`, text);
    }
    return result;
  } catch (err) {
    console.error("[DB] Query error:", err.message);
    console.error("[DB] Query was:", text);
    throw err;
  }
};

const testConnection = async () => {
  const client = await pool.connect();
  try {
    const res = await client.query(
      "SELECT NOW() AS time, current_database() AS db",
    );
    console.log(`[DB] Connected to "${res.rows[0].db}" at ${res.rows[0].time}`);
  } finally {
    client.release();
  }
};
const shutdown = async () => {
  console.log("[DB] Closing connection pool...");
  await pool.end();
  console.log("[DB] Pool closed.");
};
module.exports = { pool, query, testConnection, shutdown };
