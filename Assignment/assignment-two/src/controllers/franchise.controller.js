// Import franchise service
const service = require('../services/franchise.service');

// Create new franchise
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all franchises
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get franchise by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update franchise by ID
exports.update = async (req, res) =>
  res.json((await service.update(req.params.id, req.body)).rows[0]);

// Delete franchise by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Deleted' });
};
