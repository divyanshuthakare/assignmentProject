// Create Express router
const router = require('express').Router();

// Import student attendance controller
const c = require('../controllers/studentAttendanceController');

// Create student attendance
router.post('/', c.create);

// Get all student attendance
router.get('/', c.getAll);

// Get student attendance by ID
router.get('/:id', c.getById);

// Update student attendance by ID
router.put('/:id', c.update);

// Delete student attendance by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
