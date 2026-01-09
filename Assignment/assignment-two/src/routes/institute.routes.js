// Create Express router
const router = require('express').Router();

// Import institute controller
const c = require('../controllers/institute.controller');

// Create institute
router.post('/', c.create);

// Get all institutes
router.get('/', c.getAll);

// Get institute by ID
router.get('/:id', c.getById);

// Update institute by ID
router.put('/:id', c.update);

// Delete institute by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
