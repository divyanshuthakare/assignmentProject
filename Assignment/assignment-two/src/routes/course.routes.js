// Create Express router
const router = require('express').Router();

// Import course controller
const c = require('../controllers/course.controller');

// Create course
router.post('/', c.create);

// Get all courses
router.get('/', c.getAll);

// Get course by ID
router.get('/:id', c.getById);

// Update course by ID
router.put('/:id', c.update);

// Delete course by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
