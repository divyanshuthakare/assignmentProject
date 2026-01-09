// Import database pool
const pool = require('../config/db');

// Insert new subject
exports.create = (name, course_id) =>
  pool.query(
    'INSERT INTO subject (name, course_id) VALUES ($1,$2) RETURNING *',
    [name, course_id]
  );

// Fetch all subjects
exports.findAll = () =>
  pool.query('SELECT * FROM subject');

// Fetch subject by ID
exports.findById = (id) =>
  pool.query('SELECT * FROM subject WHERE id=$1', [id]);

// Update subject by ID
exports.update = (id, name, course_id) =>
  pool.query(
    'UPDATE subject SET name=$1, course_id=$2 WHERE id=$3 RETURNING *',
    [name, course_id, id]
  );

// Delete subject by ID
exports.remove = (id) =>
  pool.query('DELETE FROM subject WHERE id=$1', [id]);
