const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  host: "db.qpdqmvjbxcsdhctosynw.supabase.co", // ensure hostname is used
  port: 5432,
  // optional: force IPv4
  family: 4
});

pool
  .query("SELECT NOW()")
  .then(res => console.log("Database connected at:", res.rows[0].now))
  .catch(err => console.error("Database connection error:", err));

module.exports = pool;