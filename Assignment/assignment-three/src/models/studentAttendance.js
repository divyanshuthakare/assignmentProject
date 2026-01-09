// Import database pool
const pool = require('../config/db');

// Insert student attendance record
exports.create = (student_id, attendance_date, status) =>
  pool.query(
    `INSERT INTO student_attendance (student_id, attendance_date, status)
     VALUES ($1,$2,$3) RETURNING *`,
    [student_id, attendance_date, status]
  );

// Fetch all student attendance records
exports.findAll = () =>
  pool.query(
    'SELECT * FROM student_attendance ORDER BY student_attendance_id'
  );

// Fetch student attendance by ID
exports.findById = (id) =>
  pool.query(
    'SELECT * FROM student_attendance WHERE student_attendance_id = $1',
    [id]
  );

// Update student attendance by ID
exports.update = (id, student_id, attendance_date, status) =>
  pool.query(
    `UPDATE student_attendance
     SET student_id=$1, attendance_date=$2, status=$3
     WHERE student_attendance_id=$4
     RETURNING *`,
    [student_id, attendance_date, status, id]
  );

// Delete student attendance by ID
exports.remove = (id) =>
  pool.query(
    'DELETE FROM student_attendance WHERE student_attendance_id=$1',
    [id]
  );
