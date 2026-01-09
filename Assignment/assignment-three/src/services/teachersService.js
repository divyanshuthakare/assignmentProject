// Import teachers model
const model = require('../models/teachers');

// Create new teacher
exports.create = (d) =>
  model.create(d.full_name, d.subject, d.role_id);

// Get all teachers
exports.getAll = () =>
  model.findAll();

// Get teacher by ID
exports.getById = (id) =>
  model.findById(id);

// Update teacher by ID
exports.update = (id, d) =>
  model.update(id, d.full_name, d.subject, d.role_id);

// Delete teacher by ID
exports.remove = (id) =>
  model.remove(id);
