// Import database pool
const pool = require('../config/db');

// Insert staff attendance record
exports.create = (staff_id, attendance_date, status) =>
  pool.query(
    `INSERT INTO staff_attendance (staff_id, attendance_date, status)
     VALUES ($1,$2,$3) RETURNING *`,
    [staff_id, attendance_date, status]
  );

// Fetch all staff attendance records
exports.findAll = () =>
  pool.query(
    'SELECT * FROM staff_attendance ORDER BY staff_attendance_id'
  );

// Fetch staff attendance by ID
exports.findById = (id) =>
  pool.query(
    'SELECT * FROM staff_attendance WHERE staff_attendance_id=$1',
    [id]
  );

// Update staff attendance by ID
exports.update = (id, staff_id, attendance_date, status) =>
  pool.query(
    `UPDATE staff_attendance
     SET staff_id=$1, attendance_date=$2, status=$3
     WHERE staff_attendance_id=$4
     RETURNING *`,
    [staff_id, attendance_date, status, id]
  );

// Delete staff attendance by ID
exports.remove = (id) =>
  pool.query(
    'DELETE FROM staff_attendance WHERE staff_attendance_id=$1',
    [id]
  );
