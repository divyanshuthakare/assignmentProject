// Create Express router
const router = require('express').Router();

// Import teachers controller
const c = require('../controllers/teachersController');

// Create teacher
router.post('/', c.create);

// Get all teachers
router.get('/', c.getAll);

// Get teacher by ID
router.get('/:id', c.getById);

// Update teacher by ID
router.put('/:id', c.update);

// Delete teacher by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
