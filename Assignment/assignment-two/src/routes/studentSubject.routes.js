// Create Express router
const router = require('express').Router();

// Import student-subject controller
const c = require('../controllers/studentSubject.controller');

// Assign subject to student
router.post('/', c.create);

// Get all student-subject records
router.get('/', c.getAll);

// Delete student-subject record
router.delete('/:id', c.remove);

// Export router
module.exports = router;
