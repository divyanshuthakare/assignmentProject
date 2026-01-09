// Import student attendance model
const model = require('../models/studentAttendance');

// Create student attendance
exports.create = (d) =>
  model.create(d.student_id, d.attendance_date, d.status);

// Get all student attendance
exports.getAll = () =>
  model.findAll();

// Get student attendance by ID
exports.getById = (id) =>
  model.findById(id);

// Update student attendance by ID
exports.update = (id, d) =>
  model.update(id, d.student_id, d.attendance_date, d.status);

// Delete student attendance by ID
exports.remove = (id) =>
  model.remove(id);
