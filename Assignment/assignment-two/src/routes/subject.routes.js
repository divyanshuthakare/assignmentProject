// Create Express router
const router = require('express').Router();

// Import subject controller
const c = require('../controllers/subject.controller');

// Create subject
router.post('/', c.create);

// Get all subjects
router.get('/', c.getAll);

// Get subject by ID
router.get('/:id', c.getById);

// Update subject by ID
router.put('/:id', c.update);

// Delete subject by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
