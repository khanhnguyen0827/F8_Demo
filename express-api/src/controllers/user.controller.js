const UserModel = require('../models/user.model');

/**
 * User Controller
 * Quản lý các logic xử lý Request và Response của API User.
 */

// @desc    Lấy toàn bộ danh sách User
// @route   GET /api/users
// @access  Public
const getAllUsers = (req, res) => {
  try {
    const users = UserModel.findAll();
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Có lỗi xảy ra khi lấy danh sách người dùng.",
      error: error.message
    });
  }
};

// @desc    Lấy chi tiết một User theo ID
// @route   GET /api/users/:id
// @access  Public
const getUserById = (req, res) => {
  try {
    const userId = req.params.id;
    const user = UserModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy người dùng có ID: ${userId}`
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Có lỗi xảy ra khi tìm thông tin người dùng.",
      error: error.message
    });
  }
};

// @desc    Thêm mới một User
// @route   POST /api/users
// @access  Public
const createUser = (req, res) => {
  try {
    const { name, email, role } = req.body;

    // Validate các thông tin bắt buộc
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng cung cấp đầy đủ thông tin name và email."
      });
    }

    // Kiểm tra xem email đã tồn tại hay chưa
    const existingUser = UserModel.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email này đã được đăng ký trong hệ thống."
      });
    }

    // Tạo mới user
    const newUser = UserModel.create({ name, email, role });
    res.status(201).json({
      success: true,
      message: "Đăng ký người dùng thành công.",
      data: newUser
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Có lỗi xảy ra khi tạo mới người dùng.",
      error: error.message
    });
  }
};

// @desc    Cập nhật thông tin User theo ID
// @route   PUT /api/users/:id
// @access  Public
const updateUser = (req, res) => {
  try {
    const userId = req.params.id;
    const { name, email, role } = req.body;

    // Kiểm tra xem User có tồn tại không
    const user = UserModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy người dùng có ID: ${userId}`
      });
    }

    // Nếu người dùng thay đổi email, hãy kiểm tra trùng lặp email với người khác
    if (email && email.toLowerCase() !== user.email.toLowerCase()) {
      const existingUser = UserModel.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Email này đã được sử dụng bởi người dùng khác."
        });
      }
    }

    // Thực hiện cập nhật
    const updatedUser = UserModel.update(userId, { name, email, role });
    res.status(200).json({
      success: true,
      message: "Cập nhật thông tin người dùng thành công.",
      data: updatedUser
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Có lỗi xảy ra khi cập nhật thông tin người dùng.",
      error: error.message
    });
  }
};

// @desc    Xóa User theo ID
// @route   DELETE /api/users/:id
// @access  Public
const deleteUser = (req, res) => {
  try {
    const userId = req.params.id;
    const isDeleted = UserModel.delete(userId);

    if (!isDeleted) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy người dùng có ID: ${userId} để xóa.`
      });
    }

    res.status(200).json({
      success: true,
      message: `Xóa thành công người dùng có ID: ${userId}`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Có lỗi xảy ra khi xóa người dùng.",
      error: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
