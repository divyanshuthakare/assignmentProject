// Import PostgreSQL Pool
const { Pool } = require("pg");

// Create database connection pool
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "AttendanceDatabase",
  password: "Deva@123",
  port: 5432,
});

// Export pool for reuse
module.exports = pool;
