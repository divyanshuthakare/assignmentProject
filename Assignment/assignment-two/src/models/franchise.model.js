// Import database pool
const pool = require("../config/db");

// Insert new franchise
exports.create = (name) =>
  pool.query("INSERT INTO franchise (name) VALUES ($1) RETURNING *", [name]);

// Fetch all franchises
exports.findAll = () =>
  pool.query("SELECT * FROM franchise ORDER BY id");

// Fetch franchise by ID
exports.findById = (id) =>
  pool.query("SELECT * FROM franchise WHERE id=$1", [id]);

// Update franchise by ID
exports.update = (id, name) =>
  pool.query("UPDATE franchise SET name=$1 WHERE id=$2 RETURNING *", [
    name,
    id,
  ]);

// Delete franchise by ID
exports.remove = (id) =>
  pool.query("DELETE FROM franchise WHERE id=$1", [id]);
