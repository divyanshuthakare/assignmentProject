// Import teacher attendance model
const model = require('../models/teacherAttendance');

// Create teacher attendance
exports.create = (d) =>
  model.create(d.teacher_id, d.attendance_date, d.status);

// Get all teacher attendance
exports.getAll = () =>
  model.findAll();

// Get teacher attendance by ID
exports.getById = (id) =>
  model.findById(id);

// Update teacher attendance by ID
exports.update = (id, d) =>
  model.update(id, d.teacher_id, d.attendance_date, d.status);

// Delete teacher attendance by ID
exports.remove = (id) =>
  model.remove(id);
