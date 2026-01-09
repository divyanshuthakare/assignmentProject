// Import students service
const service = require('../services/studentsService');

// Create new student
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all students
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get student by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update student by ID
exports.update = async (req, res) =>
  res.json((await service.update(req.params.id, req.body)).rows[0]);

// Delete student by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Student deleted' });
};
