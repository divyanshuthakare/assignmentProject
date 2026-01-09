// Import database pool
const pool = require('../config/db');

// Insert new course
exports.create = (name, institute_id) =>
  pool.query(
    'INSERT INTO course (name, institute_id) VALUES ($1,$2) RETURNING *',
    [name, institute_id]
  );

// Fetch all courses
exports.findAll = () =>
  pool.query('SELECT * FROM course');

// Fetch course by ID
exports.findById = (id) =>
  pool.query('SELECT * FROM course WHERE id=$1', [id]);

// Update course by ID
exports.update = (id, name, institute_id) =>
  pool.query(
    'UPDATE course SET name=$1, institute_id=$2 WHERE id=$3 RETURNING *',
    [name, institute_id, id]
  );

// Delete course by ID
exports.remove = (id) =>
  pool.query('DELETE FROM course WHERE id=$1', [id]);
