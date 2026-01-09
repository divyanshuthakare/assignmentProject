// Create Express router
const router = require('express').Router();

// Import staff controller
const c = require('../controllers/staffController');

// Create staff
router.post('/', c.create);

// Get all staff
router.get('/', c.getAll);

// Get staff by ID
router.get('/:id', c.getById);

// Update staff by ID
router.put('/:id', c.update);

// Delete staff by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
