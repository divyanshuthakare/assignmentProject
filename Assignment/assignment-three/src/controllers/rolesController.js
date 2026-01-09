// Import roles service
const service = require('../services/rolesService');

// Create new role
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all roles
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get role by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update role by ID
exports.update = async (req, res) =>
  res.json((await service.update(req.params.id, req.body)).rows[0]);

// Delete role by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Role deleted' });
};
