const express = require('express');
const router = express.Router();
const { getCounts } = require('../controllers/countController.js');

// @route   GET /api/count
// @desc    Get all counts
// @access  Public
router.get('/', getCounts);

module.exports = router;
