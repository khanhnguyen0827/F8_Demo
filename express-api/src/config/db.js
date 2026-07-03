/**
 * Giả lập Database dưới dạng In-Memory Array
 * Giúp chạy ứng dụng ngay lập tức mà không cần kết nối MongoDB/SQL.
 */
const users = [
  {
    id: 1,
    name: "Nguyen Van A",
    email: "a@gmail.com",
    role: "Admin",
    createdAt: new Date("2026-01-15T08:30:00.000Z").toISOString()
  },
  {
    id: 2,
    name: "Tran Thi B",
    email: "b@gmail.com",
    role: "User",
    createdAt: new Date("2026-02-20T10:15:00.000Z").toISOString()
  }
];

module.exports = {
  users
};
