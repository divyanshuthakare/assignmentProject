// Import database pool
const pool = require('../config/db');

// Insert new teacher
exports.create = (full_name, subject, role_id) =>
  pool.query(
    `INSERT INTO teachers (full_name, subject, role_id)
     VALUES ($1,$2,$3) RETURNING *`,
    [full_name, subject, role_id]
  );

// Fetch all teachers
exports.findAll = () =>
  pool.query('SELECT * FROM teachers ORDER BY teacher_id');

// Fetch teacher by ID
exports.findById = (id) =>
  pool.query('SELECT * FROM teachers WHERE teacher_id = $1', [id]);

// Update teacher by ID
exports.update = (id, full_name, subject, role_id) =>
  pool.query(
    `UPDATE teachers
     SET full_name=$1, subject=$2, role_id=$3
     WHERE teacher_id=$4 RETURNING *`,
    [full_name, subject, role_id, id]
  );

// Delete teacher by ID
exports.remove = (id) =>
  pool.query('DELETE FROM teachers WHERE teacher_id=$1', [id]);
