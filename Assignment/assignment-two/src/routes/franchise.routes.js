// Create Express router
const router = require('express').Router();

// Import franchise controller
const c = require('../controllers/franchise.controller');

// Create franchise
router.post('/', c.create);

// Get all franchises
router.get('/', c.getAll);

// Get franchise by ID
router.get('/:id', c.getById);

// Update franchise by ID
router.put('/:id', c.update);

// Delete franchise by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
