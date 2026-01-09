// Import students model
const model = require('../models/students');

// Create new student
exports.create = (d) =>
  model.create(d.full_name, d.role_id);

// Get all students
exports.getAll = () =>
  model.findAll();

// Get student by ID
exports.getById = (id) =>
  model.findById(id);

// Update student by ID
exports.update = (id, d) =>
  model.update(id, d.full_name, d.role_id);

// Delete student by ID
exports.remove = (id) =>
  model.remove(id);
