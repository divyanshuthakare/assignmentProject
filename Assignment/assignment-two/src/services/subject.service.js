// Import subject model
const model = require('../models/subject.model');

// Create new subject
exports.create = (d) =>
  model.create(d.name, d.course_id);

// Get all subjects
exports.getAll = () =>
  model.findAll();

// Get subject by ID
exports.getById = (id) =>
  model.findById(id);

// Update subject by ID
exports.update = (id, d) =>
  model.update(id, d.name, d.course_id);

// Delete subject by ID
exports.remove = (id) =>
  model.remove(id);
