// Create Express router
const router = require('express').Router();

// Import students controller
const c = require('../controllers/studentsController');

// Create student
router.post('/', c.create);

// Get all students
router.get('/', c.getAll);

// Get student by ID
router.get('/:id', c.getById);

// Update student by ID
router.put('/:id', c.update);

// Delete student by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
