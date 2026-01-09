// Import institute model
const model = require('../models/institute.model');

// Create new institute
exports.create = (d) =>
  model.create(d.name, d.franchise_id);

// Get all institutes
exports.getAll = () =>
  model.findAll();

// Get institute by ID
exports.getById = (id) =>
  model.findById(id);

// Update institute by ID
exports.update = (id, d) =>
  model.update(id, d.name, d.franchise_id);

// Delete institute by ID
exports.remove = (id) =>
  model.remove(id);
