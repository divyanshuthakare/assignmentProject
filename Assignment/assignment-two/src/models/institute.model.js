// Import database pool
const pool = require('../config/db');

// Insert new institute
exports.create = (name, franchise_id) =>
  pool.query(
    'INSERT INTO institute (name, franchise_id) VALUES ($1,$2) RETURNING *',
    [name, franchise_id]
  );

// Fetch all institutes
exports.findAll = () =>
  pool.query('SELECT * FROM institute');

// Fetch institute by ID
exports.findById = (id) =>
  pool.query('SELECT * FROM institute WHERE id=$1', [id]);

// Update institute by ID
exports.update = (id, name, franchise_id) =>
  pool.query(
    'UPDATE institute SET name=$1, franchise_id=$2 WHERE id=$3 RETURNING *',
    [name, franchise_id, id]
  );

// Delete institute by ID
exports.remove = (id) =>
  pool.query('DELETE FROM institute WHERE id=$1', [id]);
