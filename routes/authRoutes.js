const express = require('express');
const router = express.Router();
// Pull the functions from the controller
const { register, login } = require('../controllers/authController');

// Make sure these variables (register, login) are NOT undefined
router.post('/register', register);
router.post('/login', login);

module.exports = router;