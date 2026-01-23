const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validateAuthRequest = require('../middlewares/validateAuth');

router.post('/register', validateAuthRequest, authController.register);
router.post('/login', validateAuthRequest, authController.login);

module.exports = router;
