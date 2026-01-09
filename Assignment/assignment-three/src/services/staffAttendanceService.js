// Import staff attendance model
const model = require('../models/staffAttendance');

// Create staff attendance
exports.create = (d) =>
  model.create(d.staff_id, d.attendance_date, d.status);

// Get all staff attendance
exports.getAll = () =>
  model.findAll();

// Get staff attendance by ID
exports.getById = (id) =>
  model.findById(id);

// Update staff attendance by ID
exports.update = (id, d) =>
  model.update(id, d.staff_id, d.attendance_date, d.status);

// Delete staff attendance by ID
exports.remove = (id) =>
  model.remove(id);
