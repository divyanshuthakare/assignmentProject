// Import staff model
const model = require('../models/staff');

// Create new staff
exports.create = (d) =>
  model.create(d.full_name, d.department, d.role_id);

// Get all staff
exports.getAll = () =>
  model.findAll();

// Get staff by ID
exports.getById = (id) =>
  model.findById(id);

// Update staff by ID
exports.update = (id, d) =>
  model.update(id, d.full_name, d.department, d.role_id);

// Delete staff by ID
exports.remove = (id) =>
  model.remove(id);
