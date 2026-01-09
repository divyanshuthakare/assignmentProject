// Import student-subject model
const model = require('../models/studentSubject.model');

// Assign subject to student
exports.create = (d) =>
  model.create(d.student_id, d.subject_id);

// Get all student-subject records
exports.getAll = () =>
  model.findAll();

// Delete student-subject record
exports.remove = (id) =>
  model.remove(id);
