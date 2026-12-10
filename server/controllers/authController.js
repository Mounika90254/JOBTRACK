
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Common error handler
const handleError = (res, error) => {
    console.error('Authentication Error:', error);

    if (error.code === 11000) {
        return res.status(409).json({
            message: 'An account with this email already exists.'
        });
    }

    if (error.name === 'ValidationError') {
        return res.status(400).json({
            message: error.message
        });
    }

    return res.status(500).json({
        message: 'Something went wrong. Please try again.'
    });
};

// Register a new user
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Name, email and password are required.'
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        // Validate name
        if (cleanName.length < 2 || cleanName.length > 50) {
            return res.status(400).json({
                message: 'Name must contain 2 to 50 characters.'
            });
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanEmail)) {
            return res.status(400).json({
                message: 'Please enter a valid email address.'
            });
        }

        // Validate password
        if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters and cannot exceed 72 bytes.'
            });
        }

        // Check existing account
        const existingUser = await User.findOne({
            email: cleanEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'User already exists.'
            });
        }

        // Hash password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: cleanName,
            email: cleanEmail,
            password: hashedPassword
        });

        return res.status(201).json({
            message: 'Registration successful',
            userId: user._id
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// Login an existing user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Email and password are required.'
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: cleanEmail
        });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is missing.');

            return res.status(500).json({
                message: 'Authentication configuration error.'
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// Update profile
const updateProfile = async (req, res) => {
    try {
        const { name } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Name is required.'
            });
        }

        const cleanName = name.trim();

        if (cleanName.length < 2 || cleanName.length > 50) {
            return res.status(400).json({
                message: 'Name must contain 2 to 50 characters.'
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: { name: cleanName } },
            {
                new: true,
                runValidators: true
            }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        return res.status(200).json({
            message: 'Profile updated successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// Change password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (
            typeof currentPassword !== 'string' ||
            typeof newPassword !== 'string' ||
            !currentPassword ||
            !newPassword
        ) {
            return res.status(400).json({
                message: 'Please provide both passwords.'
            });
        }

        if (
            newPassword.length < 8 ||
            Buffer.byteLength(newPassword, 'utf8') > 72
        ) {
            return res.status(400).json({
                message: 'New password must contain at least 8 characters and cannot exceed 72 bytes.'
            });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({
                message: 'New password must be different from current password.'
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Current password is incorrect.'
            });
        }

        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        return res.status(200).json({
            message: 'Password changed successfully. Please log in again.'
        });

    } catch (error) {
        return handleError(res, error);
    }
};

module.exports = {
    registerUser,
    loginUser,
    updateProfile,
    changePassword
};
