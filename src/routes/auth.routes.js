const express = require('express');
const authController = require('../controlers/auth.controller');

const router = express.Router();


router.post('/register', authController.register)

router.post("/login", authController.loginUser)

router.post("/logout", authController.logoutUser)

module.exports = router;
