// Import franchise model
const model = require('../models/franchise.model');

// Create new franchise
exports.create = (d) =>
  model.create(d.name);

// Get all franchises
exports.getAll = () =>
  model.findAll();

// Get franchise by ID
exports.getById = (id) =>
  model.findById(id);

// Update franchise by ID
exports.update = (id, d) =>
  model.update(id, d.name);

// Delete franchise by ID
exports.remove = (id) =>
  model.remove(id);
