const { users } = require('../config/db');

/**
 * UserModel thực hiện các thao tác xử lý dữ liệu với User.
 * Được thiết kế dưới dạng Class tĩnh để giả lập các phương thức giống Mongoose/Sequelize.
 * Sau này khi tích hợp Database thật, bạn chỉ cần thay đổi các phương thức bên trong Class này
 * mà không cần sửa đổi Code ở Controllers hay Routes.
 */
class UserModel {
  
  // Lấy toàn bộ danh sách User
  static findAll() {
    return users;
  }

  // Tìm kiếm User theo ID
  static findById(id) {
    return users.find(user => user.id === parseInt(id));
  }

  // Tìm kiếm User theo Email (để kiểm tra trùng lặp email khi đăng ký/cập nhật)
  static findByEmail(email) {
    if (!email) return null;
    return users.find(user => user.email.toLowerCase() === email.toLowerCase());
  }

  // Thêm mới User
  static create(data) {
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const newUser = {
      id: newId,
      name: data.name,
      email: data.email,
      role: data.role || "User",
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    return newUser;
  }

  // Cập nhật User theo ID
  static update(id, data) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) return null;

    users[userIndex] = {
      ...users[userIndex],
      name: data.name !== undefined ? data.name : users[userIndex].name,
      email: data.email !== undefined ? data.email : users[userIndex].email,
      role: data.role !== undefined ? data.role : users[userIndex].role,
      updatedAt: new Date().toISOString()
    };

    return users[userIndex];
  }

  // Xóa User theo ID
  static delete(id) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) return false;

    users.splice(userIndex, 1);
    return true;
  }
}

module.exports = UserModel;
