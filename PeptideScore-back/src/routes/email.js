const express = require('express');
const router = express.Router();
const { emailController } = require('../controllers/emailController');

router.post('/free-sample-test-submission', emailController);

module.exports = router; 