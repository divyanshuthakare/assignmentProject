// Create Express router
const router = require('express').Router();

// Import roles controller
const c = require('../controllers/rolesController');

// Create role
router.post('/', c.create);

// Get all roles
router.get('/', c.getAll);

// Get role by ID
router.get('/:id', c.getById);

// Update role by ID
router.put('/:id', c.update);

// Delete role by ID
router.delete('/:id', c.remove);

// Export router
module.exports = router;
