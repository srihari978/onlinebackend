const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// Debug: log the URL (mask password) and try connection
console.log("DATABASE_URL:", process.env.DATABASE_URL?.replace(/:[^:@]+@/, ":*****@"));

pool
  .query("SELECT NOW()")
  .then(res => console.log("Database connected at:", res.rows[0].now))
  .catch(err => console.error("Database connection error:", err));

module.exports = pool;