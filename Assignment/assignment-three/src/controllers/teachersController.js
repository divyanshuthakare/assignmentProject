// Import teachers service
const service = require('../services/teachersService');

// Create new teacher
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all teachers
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get teacher by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update teacher by ID
exports.update = async (req, res) =>
  res.json((await service.update(req.params.id, req.body)).rows[0]);

// Delete teacher by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Teacher deleted' });
};
