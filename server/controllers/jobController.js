
const Job = require('../models/Job');
const mongoose = require('mongoose');

// Allowed fields that users can modify
const allowedFields = [
    'company',
    'position',
    'status',
    'location',
    'jobType',
    'appliedDate'
];

// Common error handler
const handleError = (res, error) => {
    console.error('Job Controller Error:', error);

    if (
        error.name === 'ValidationError' ||
        error.name === 'CastError'
    ) {
        return res.status(400).json({
            message: error.message
        });
    }

    return res.status(500).json({
        message: 'Internal server error. Please try again.'
    });
};

// 1. Add a new job
const addJob = async (req, res) => {
    try {
        const {
            company,
            position,
            status,
            location,
            jobType,
            appliedDate
        } = req.body;

        // Validate required fields
        if (
            !company ||
            !company.trim() ||
            !position ||
            !position.trim()
        ) {
            return res.status(400).json({
                message: 'Company and position are required.'
            });
        }

        // Create job for the logged-in user only
        const job = await Job.create({
            company: company.trim(),
            position: position.trim(),
            status: status || 'Applied',
            location: location || '',
            jobType: jobType || 'Full-time',
            appliedDate,
            user: req.user.id
        });

        return res.status(201).json({
            message: 'Job added successfully',
            job
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 2. Get all jobs of logged-in user
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json(jobs);

    } catch (error) {
        return handleError(res, error);
    }
};

// 3. Update a job
const updateJob = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid job ID.'
            });
        }

        // Only allow approved fields
        const updateData = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        // Prevent empty updates
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: 'No valid fields provided for update.'
            });
        }

        // Validate text fields
        if (
            updateData.company !== undefined &&
            !String(updateData.company).trim()
        ) {
            return res.status(400).json({
                message: 'Company name cannot be empty.'
            });
        }

        if (
            updateData.position !== undefined &&
            !String(updateData.position).trim()
        ) {
            return res.status(400).json({
                message: 'Job position cannot be empty.'
            });
        }

        if (updateData.company !== undefined) {
            updateData.company = String(updateData.company).trim();
        }

        if (updateData.position !== undefined) {
            updateData.position = String(updateData.position).trim();
        }

        // Find and update only the logged-in user's job
        const job = await Job.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id
            },
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                message: 'Job not found.'
            });
        }

        return res.status(200).json({
            message: 'Job updated successfully',
            job
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 4. Delete a job
const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid job ID.'
            });
        }

        const job = await Job.findOneAndDelete({
            _id: id,
            user: req.user.id
        });

        if (!job) {
            return res.status(404).json({
                message: 'Job not found.'
            });
        }

        return res.status(200).json({
            message: 'Job deleted successfully'
        });

    } catch (error) {
        return handleError(res, error);
    }
};

module.exports = {
    addJob,
    getJobs,
    updateJob,
    deleteJob
};
