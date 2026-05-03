const express = require('express');
const router = express.Router();
const {
  register,
  login,
  oauth,
  getMe,
  logout
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const {
  validateRegistration,
  validateLogin,
  validateOAuth
} = require('../middleware/validation');

// @route   POST /api/auth/register
// @desc    Register user with email/password
// @access  Public
router.post('/register', validateRegistration, register);

// @route   POST /api/auth/login
// @desc    Login user with email/password
// @access  Public
router.post('/login', validateLogin, login);

// @route   POST /api/auth/oauth
// @desc    OAuth login/register (from frontend)
// @access  Public
router.post('/oauth', validateOAuth, oauth);

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', protect, getMe);

// @route   POST /api/auth/logout
// @desc    Logout user
// @access  Public
router.post('/logout', logout);

module.exports = router;
