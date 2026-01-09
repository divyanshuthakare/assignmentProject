// Import staff attendance service
const service = require('../services/staffAttendanceService');

// Create staff attendance record
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all staff attendance records
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get staff attendance by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update staff attendance by ID
exports.update = async (req, res) =>
  res.json(
    (await service.update(req.params.id, req.body)).rows[0]
  );

// Delete staff attendance by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Staff attendance deleted' });
};
