// Import database pool
const pool = require('../config/db');

// Assign subject to student
exports.create = (student_id, subject_id) =>
  pool.query(
    'INSERT INTO student_subject (student_id, subject_id) VALUES ($1,$2)',
    [student_id, subject_id]
  );

// Fetch all student-subject records
exports.findAll = () =>
  pool.query('SELECT * FROM student_subject');

// Delete student-subject record by ID
exports.remove = (id) =>
  pool.query('DELETE FROM student_subject WHERE id=$1', [id]);
