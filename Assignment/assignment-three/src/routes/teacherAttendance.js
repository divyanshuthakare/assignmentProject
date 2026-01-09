// Create Express router
const router = require('express').Router();

// Import teacher attendance controller
const c = require('../controllers/teacherAttendanceController');

// Create teacher attendance
router.post('/', c.create);

// Get all teacher attendance
router.get('/', c.getAll);

// Get teacher attendance by ID
router.get('/:id', c.getById);

// Update teacher attendance by ID
router.put('/:id', c.update);

// Delete teacher attendance by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
