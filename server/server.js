
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    'http://localhost:5173',
    ...(process.env.FRONTEND_URL
        ? process.env.FRONTEND_URL.split(',').map(url => url.trim())
        : [])
];

// CORS configuration
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Limit incoming request size
app.use(express.json({ limit: '10kb' }));

// Request logging
app.use((req, res, next) => {
    console.log('REQUEST:', req.method, req.originalUrl);
    next();
});

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'JobTrack API is running'
    });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Job application routes
app.use('/api/jobs', jobRoutes);

// Root route
app.get('/', (req, res) => {
    res.send('JobTrack Backend is Running!');
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Central error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err.message);

    if (err.message === 'Origin not allowed by CORS') {
        return res.status(403).json({
            message: 'Request origin is not allowed'
        });
    }

    if (err.type === 'entity.too.large') {
        return res.status(413).json({
            message: 'Request body is too large'
        });
    }

    res.status(500).json({
        message: 'Internal server error'
    });
});

// Connect to MongoDB before starting server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is missing from environment variables');
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB Connected Successfully!');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
