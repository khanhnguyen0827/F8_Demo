const UserModel = require('../models/user.model');

/**
 * Auth Controller
 * Xử lý logic nghiệp vụ xác thực đăng nhập người dùng.
 */

// @desc    Xác thực và đăng nhập người dùng
// @route   POST /api/auth/login
// @access  Public
const login = (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Kiểm tra dữ liệu đầu vào
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng cung cấp đầy đủ cả email và mật khẩu."
      });
    }

    // 2. Tìm kiếm người dùng dựa trên email trong Database giả lập
    const user = UserModel.findByEmail(email);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email này chưa được đăng ký trong hệ thống."
      });
    }

    // 3. Kiểm tra mật khẩu (Xác thực mật khẩu giả lập: mặc định là 'password123')
    const MOCK_PASSWORD = "password123";
    if (password !== MOCK_PASSWORD) {
      return res.status(401).json({
        success: false,
        message: "Mật khẩu không chính xác. Hãy thử lại với 'password123'."
      });
    }

    // 4. Sinh Mock Token giả lập (Thực tế sẽ sử dụng thư viện jsonwebtoken)
    const mockToken = `mock_jwt_token_for_user_${user.id}_${Buffer.from(user.email).toString('base64')}`;

    // 5. Trả về Response đăng nhập thành công
    res.status(200).json({
      success: true,
      message: "Đăng nhập thành công!",
      token: mockToken,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Đã có lỗi hệ thống xảy ra khi thực hiện đăng nhập.",
      error: error.message
    });
  }
};

module.exports = {
  login
};
