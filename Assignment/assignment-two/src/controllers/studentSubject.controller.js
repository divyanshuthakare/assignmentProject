// Import student-subject service
const service = require('../services/studentSubject.service');

// Assign subject to student
exports.create = async (req, res) => {
  await service.create(req.body);
  res.json({ message: 'Assigned' });
};

// Get all student-subject records
exports.getAll = async (req, res) =>
  res.json((await service.getAll()).rows);

// Remove student-subject mapping
exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Deleted' });
};
