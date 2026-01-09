// Import database pool
const pool = require('../config/db');

// Insert teacher attendance record
exports.create = (teacher_id, attendance_date, status) =>
  pool.query(
    `INSERT INTO teacher_attendance (teacher_id, attendance_date, status)
     VALUES ($1,$2,$3) RETURNING *`,
    [teacher_id, attendance_date, status]
  );

// Fetch all teacher attendance records
exports.findAll = () =>
  pool.query(
    'SELECT * FROM teacher_attendance ORDER BY teacher_attendance_id'
  );

// Fetch teacher attendance by ID
exports.findById = (id) =>
  pool.query(
    'SELECT * FROM teacher_attendance WHERE teacher_attendance_id=$1',
    [id]
  );

// Update teacher attendance by ID
exports.update = (id, teacher_id, attendance_date, status) =>
  pool.query(
    `UPDATE teacher_attendance
     SET teacher_id=$1, attendance_date=$2, status=$3
     WHERE teacher_attendance_id=$4
     RETURNING *`,
    [teacher_id, attendance_date, status, id]
  );

// Delete teacher attendance by ID
exports.remove = (id) =>
  pool.query(
    'DELETE FROM teacher_attendance WHERE teacher_attendance_id=$1',
    [id]
  );
