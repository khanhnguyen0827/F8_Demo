const express = require('express');
const dotenv = require('dotenv');
const userRoutes = require('./routes/user.routes');
const authRoutes = require('./routes/auth.routes');

// Tải các cấu hình từ file .env vào process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// 1. Cấu hình Middlewares cơ bản
// ==========================================
app.use(express.json()); // Hỗ trợ đọc dữ liệu JSON gửi lên trong body
app.use(express.urlencoded({ extended: true })); // Hỗ trợ đọc x-www-form-urlencoded
app.use(express.static('public')); // Phục vụ các file giao diện tĩnh trong thư mục public

// Middleware log lịch sử các request
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} request gửi tới: ${req.url}`);
  next();
});

// ==========================================
// 2. Cấu hình các Routes (Định tuyến)
// ==========================================

// Route chào mừng trang chủ
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Chào mừng bạn đến với Node.js/Express User CRUD API!",
    version: "1.0.0",
    author: "Antigravity AI",
    pages: {
      login: "http://localhost:3000/login.html"
    },
    endpoints: {
      login: "POST /api/auth/login",
      getAllUsers: "GET /api/users",
      getUserDetails: "GET /api/users/:id",
      createUser: "POST /api/users",
      updateUser: "PUT /api/users/:id",
      deleteUser: "DELETE /api/users/:id"
    }
  });
});

// Đăng ký toàn bộ các endpoint CRUD của User dưới prefix `/api/users`
app.use('/api/users', userRoutes);

// Đăng ký API Route xác thực đăng nhập
app.use('/api/auth', authRoutes);

// ==========================================
// 3. Xử lý Lỗi & Endpoint không tồn tại
// ==========================================

// Xử lý 404 (Không tìm thấy route tương thích)
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Đường dẫn API '${req.originalUrl}' không tồn tại.`
  });
});

// Global Error Handler (Middleware bắt lỗi hệ thống tập trung)
app.use((err, req, res, next) => {
  console.error("Lỗi Server:", err.stack);
  res.status(500).json({
    success: false,
    message: "Đã xảy ra lỗi nghiêm trọng từ phía server.",
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// ==========================================
// 4. Khởi chạy Server
// ==========================================
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🎉 Server đã khởi động thành công!`);
  console.log(`🚀 Chế độ hoạt động: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📡 URL local của bạn: http://localhost:${PORT}`);
  console.log(`====================================================`);
});
