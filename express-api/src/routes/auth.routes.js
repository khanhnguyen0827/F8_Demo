const express = require('express');
const router = express.Router();
const { login } = require('../controllers/auth.controller');

/**
 * Định tuyến (Routes) cho chức năng Xác thực (Authentication)
 * Tất cả các tuyến đường này sẽ được gắn tiền tố `/api/auth`
 */

// API đăng nhập: POST /api/auth/login
router.post('/login', login);

module.exports = router;
