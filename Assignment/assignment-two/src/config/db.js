// Import PostgreSQL Pool
const { Pool } = require('pg');

// Create database connection pool
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'Deva@123',
  port: 5432,
});

// Export pool 
module.exports = pool;
