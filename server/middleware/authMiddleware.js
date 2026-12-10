
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const protect = (req, res, next) => {
    try {
        // Check whether authorization header exists
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: 'Access denied. Please login first.'
            });
        }

        // Check Bearer token format
        const parts = authHeader.split(' ');

        if (
            parts.length !== 2 ||
            parts[0] !== 'Bearer' ||
            !parts[1]
        ) {
            return res.status(401).json({
                message: 'Invalid authorization format.'
            });
        }

        const token = parts[1];

        // Check JWT secret configuration
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is missing in environment variables.');

            return res.status(500).json({
                message: 'Server authentication configuration error.'
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Validate user ID inside token
        if (
            !decoded.id ||
            !mongoose.Types.ObjectId.isValid(decoded.id)
        ) {
            return res.status(401).json({
                message: 'Invalid user information in token.'
            });
        }

        // Attach authenticated user to request
        req.user = {
            id: decoded.id
        };

        next();

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                message: 'Session expired. Please login again.'
            });
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                message: 'Invalid token. Please login again.'
            });
        }

        console.error('Authentication Error:', error);

        return res.status(500).json({
            message: 'Authentication failed due to a server error.'
        });
    }
};

module.exports = protect;
