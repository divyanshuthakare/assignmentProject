// Import database pool
const pool = require('../config/db');

// Insert new student
exports.create = (full_name, role_id) =>
  pool.query(
    'INSERT INTO students (full_name, role_id) VALUES ($1,$2) RETURNING *',
    [full_name, role_id]
  );

// Fetch all students
exports.findAll = () =>
  pool.query('SELECT * FROM students ORDER BY student_id');

// Fetch student by ID
exports.findById = (id) =>
  pool.query('SELECT * FROM students WHERE student_id = $1', [id]);

// Update student by ID
exports.update = (id, full_name, role_id) =>
  pool.query(
    `UPDATE students
     SET full_name = $1, role_id = $2
     WHERE student_id = $3
     RETURNING *`,
    [full_name, role_id, id]
  );

// Delete student by ID
exports.remove = (id) =>
  pool.query('DELETE FROM students WHERE student_id = $1', [id]);
