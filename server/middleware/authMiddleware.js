
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');

const protect = async (req, res, next) => {
    try {
        // Check authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: 'Access denied. Please login first.'
            });
        }

        // Validate Bearer token format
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

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is missing.');

            return res.status(500).json({
                message: 'Server authentication configuration error.'
            });
        }

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Validate user ID
        if (
            !decoded.id ||
            !mongoose.Types.ObjectId.isValid(decoded.id)
        ) {
            return res.status(401).json({
                message: 'Invalid user information in token.'
            });
        }

        // Find authenticated user
        const user = await User.findById(decoded.id).select(
            'passwordChangedAt'
        );

        if (!user) {
            return res.status(401).json({
                message: 'User no longer exists. Please login again.'
            });
        }

        // Reject tokens issued before password change
        if (user.passwordChangedAt) {
            const passwordChangedTimestamp =
                Math.floor(user.passwordChangedAt.getTime() / 1000);

            if (decoded.iat < passwordChangedTimestamp) {
                return res.status(401).json({
                    message: 'Password changed. Please login again.'
                });
            }
        }

        // Attach authenticated user ID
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
