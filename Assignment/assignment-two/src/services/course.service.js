// Import course model
const model = require('../models/course.model');

// Create new course
exports.create = (d) =>
  model.create(d.name, d.institute_id);

// Get all courses
exports.getAll = () =>
  model.findAll();

// Get course by ID
exports.getById = (id) =>
  model.findById(id);

// Update course by ID
exports.update = (id, d) =>
  model.update(id, d.name, d.institute_id);

// Delete course by ID
exports.remove = (id) =>
  model.remove(id);
