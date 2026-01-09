// Import subject service
const service = require('../services/subject.service');

// Create new subject
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all subjects
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get subject by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update subject by ID
exports.update = async (req, res) =>
  res.json((await service.update(req.params.id, req.body)).rows[0]);

// Delete subject by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Deleted' });
};
