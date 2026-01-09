// Create Express router
const router = require('express').Router();

// Import staff attendance controller
const c = require('../controllers/staffAttendanceController');

// Create staff attendance
router.post('/', c.create);

// Get all staff attendance
router.get('/', c.getAll);

// Get staff attendance by ID
router.get('/:id', c.getById);

// Update staff attendance by ID
router.put('/:id', c.update);

// Delete staff attendance by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
