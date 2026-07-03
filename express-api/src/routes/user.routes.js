const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/user.controller');

/**
 * Định tuyến (Routes) cho tài nguyên User
 * Sử dụng router.route() để gom nhóm các method có chung đường dẫn.
 */

// Các endpoint tại đường dẫn gốc: /api/users
router.route('/')
  .get(getAllUsers)    // Lấy danh sách toàn bộ người dùng
  .post(createUser);   // Tạo mới một người dùng

// Các endpoint có tham số truyền vào ID: /api/users/:id
router.route('/:id')
  .get(getUserById)    // Lấy thông tin chi tiết một người dùng
  .put(updateUser)     // Cập nhật thông tin người dùng
  .delete(deleteUser); // Xóa thông tin người dùng

module.exports = router;
