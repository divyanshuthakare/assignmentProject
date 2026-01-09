// Import student attendance service
const service = require('../services/studentAttendanceService');

// Create student attendance record
exports.create = async (req, res) =>
  res.json((await service.create(req.body)).rows[0]);

// Get all student attendance records
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Get student attendance by ID
exports.getById = async (req, res) =>
  res.json((await service.getById(req.params.id)).rows[0]);

// Update student attendance by ID
exports.update = async (req, res) =>
  res.json(
    (await service.update(req.params.id, req.body)).rows[0]
  );

// Delete student attendance by ID
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Student attendance deleted' });
};
