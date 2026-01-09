// Import institute service
const service = require('../services/institute.service');

// Create new institute
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all institutes
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get institute by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update institute by ID
exports.update = async (req, res) =>
  res.json((await service.update(req.params.id, req.body)).rows[0]);

// Delete institute by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Deleted' });
};
