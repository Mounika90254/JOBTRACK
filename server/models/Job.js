
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({

    company: {
        type: String,
        required: [true, 'Company name is required'],
        trim: true,
        minlength: [2, 'Company name must contain at least 2 characters'],
        maxlength: [100, 'Company name cannot exceed 100 characters']
    },

    position: {
        type: String,
        required: [true, 'Job position is required'],
        trim: true,
        minlength: [2, 'Job position must contain at least 2 characters'],
        maxlength: [100, 'Job position cannot exceed 100 characters']
    },

    status: {
        type: String,
        enum: {
            values: ['Applied', 'Interview', 'Selected', 'Rejected'],
            message: 'Invalid application status'
        },
        default: 'Applied'
    },

    location: {
        type: String,
        trim: true,
        maxlength: [100, 'Location cannot exceed 100 characters'],
        default: ''
    },

    jobType: {
        type: String,
        enum: {
            values: ['Full-time', 'Part-time', 'Internship'],
            message: 'Invalid job type'
        },
        default: 'Full-time'
    },

    appliedDate: {
        type: Date,
        default: Date.now
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User reference is required'],
        index: true
    }

}, {
    timestamps: true
});

// Create and export Job model
module.exports = mongoose.model('Job', jobSchema);
