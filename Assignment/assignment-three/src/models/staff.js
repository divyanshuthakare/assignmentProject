// Import database pool
const pool = require('../config/db');

// Insert new staff
exports.create = (full_name, department, role_id) =>
  pool.query(
    `INSERT INTO staff (full_name, department, role_id)
     VALUES ($1,$2,$3) RETURNING *`,
    [full_name, department, role_id]
  );

// Fetch all staff
exports.findAll = () =>
  pool.query('SELECT * FROM staff ORDER BY staff_id');

// Fetch staff by ID
exports.findById = (id) =>
  pool.query('SELECT * FROM staff WHERE staff_id=$1', [id]);

// Update staff by ID
exports.update = (id, full_name, department, role_id) =>
  pool.query(
    `UPDATE staff
     SET full_name=$1, department=$2, role_id=$3
     WHERE staff_id=$4 RETURNING *`,
    [full_name, department, role_id, id]
  );

// Delete staff by ID
exports.remove = (id) =>
  pool.query('DELETE FROM staff WHERE staff_id=$1', [id]);
