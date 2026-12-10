
const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser,
    updateProfile,
    changePassword
} = require('../controllers/authController');

const protect = require('../middleware/authMiddleware');

const {
    loginLimiter,
    registerLimiter
} = require('../middleware/rateLimitMiddleware');

// Public routes with rate limiting
router.post('/register', registerLimiter, registerUser);
router.post('/login', loginLimiter, loginUser);

// Protected routes
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

module.exports = router;

