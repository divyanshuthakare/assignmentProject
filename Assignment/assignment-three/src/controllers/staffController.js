// Import staff service
const service = require('../services/staffService');

// Create new staff
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all staff
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get staff by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update staff by ID
exports.update = async (req, res) =>
  res.json((await service.update(req.params.id, req.body)).rows[0]);

// Delete staff by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Staff deleted' });
};
