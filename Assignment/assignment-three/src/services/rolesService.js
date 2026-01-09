// Import roles model
const model = require('../models/roles');

// Create new role
exports.create = (d) =>
  model.create(d.role_name);

// Get all roles
exports.getAll = () =>
  model.findAll();

// Get role by ID
exports.getById = (id) =>
  model.findById(id);

// Update role by ID
exports.update = (id, d) =>
  model.update(id, d.role_name);

// Delete role by ID
exports.remove = (id) =>
  model.remove(id);
