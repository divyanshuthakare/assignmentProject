// Import student model
const model = require('../models/student.model');

// Create new student
exports.create = (d) =>
  model.create(d);

// Get all students
exports.getAll = () =>
  model.findAll();

// Get student by ID
exports.getById = (id) =>
  model.findById(id);

// Update student by ID
exports.update = (id, d) =>
  model.update(id, d);

// Delete student by ID
exports.remove = (id) =>
  model.remove(id);
