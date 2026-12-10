
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    addJob,
    getJobs,
    updateJob,
    deleteJob
} = require('../controllers/jobController');

// Add a new job
router.post('/', protect, addJob);

// Get all jobs
router.get('/', protect, getJobs);

// Update a job
router.put('/:id', protect, updateJob);

// Delete a job
router.delete('/:id', protect, deleteJob);

module.exports = router;
