# Node.js/Express User CRUD API Boilerplate

Dự án này là một mã nguồn mẫu chuẩn dựng sẵn (Boilerplate) cho dự án RESTful API bằng **Node.js và Express**. Dự án được xây dựng theo kiến trúc phân lớp chuẩn **MVC (Model-View-Controller)** cùng cấu trúc thư mục tối ưu, sẵn sàng mở rộng.

---

## 📁 Cấu trúc thư mục dự án

```text
express-api/
├── src/
│   ├── config/
│   │   └── db.js              # Cơ sở dữ liệu giả lập (In-memory array)
│   ├── models/
│   │   └── user.model.js      # Định nghĩa thao tác dữ liệu User
│   ├── controllers/
│   │   └── user.controller.js # Logic điều khiển nghiệp vụ (CRUD)
│   ├── routes/
│   │   └── user.routes.js     # Định tuyến các API Endpoint của User
│   └── app.js                 # File cấu hình & khởi chạy Express server chính
├── .env                       # Biến môi trường (PORT, NODE_ENV)
├── package.json               # dependencies & scripts chạy dự án
└── README.md                  # Hướng dẫn chạy và test
```

---

## ⚡ Yêu cầu hệ thống

- Đã cài đặt [Node.js](https://nodejs.org/) (Khuyến nghị phiên bản 16.x hoặc mới hơn).

---

## 🚀 Hướng dẫn khởi chạy

### Bước 1: Di chuyển vào thư mục dự án
Mở terminal/cmd lên và gõ:
```bash
cd d:/F8/express-api
```

### Bước 2: Cài đặt các thư viện (dependencies)
```bash
npm install
```

### Bước 3: Chạy dự án ở môi trường phát triển (Development)
Sử dụng `nodemon` để tự động reload server khi bạn chỉnh sửa file mã nguồn:
```bash
npm run dev
```

Server sẽ chạy tại địa chỉ: **`http://localhost:3000`**

---

## 📡 Danh sách các API Endpoints và cách Test nhanh

Dưới đây là các lệnh cURL (có thể chạy trên Terminal hoặc Git Bash) để bạn test trực tiếp các chức năng của API:

### 1. Lấy danh sách toàn bộ User
* **Method:** `GET`
* **URL:** `http://localhost:3000/api/users`
* **Lệnh test cURL:**
  ```bash
  curl http://localhost:3000/api/users
  ```

### 2. Lấy thông tin chi tiết một User
* **Method:** `GET`
* **URL:** `http://localhost:3000/api/users/:id`
* **Lệnh test cURL (ví dụ ID = 1):**
  ```bash
  curl http://localhost:3000/api/users/1
  ```

### 3. Tạo mới một User
* **Method:** `POST`
* **URL:** `http://localhost:3000/api/users`
* **Body (JSON):** `{ "name": "Nguyen Van C", "email": "c@gmail.com", "role": "User" }`
* **Lệnh test cURL:**
  ```bash
  curl -X POST -H "Content-Type: application/json" -d "{\"name\":\"Nguyen Van C\",\"email\":\"c@gmail.com\",\"role\":\"User\"}" http://localhost:3000/api/users
  ```

### 4. Cập nhật thông tin User theo ID
* **Method:** `PUT`
* **URL:** `http://localhost:3000/api/users/:id`
* **Body (JSON):** `{ "name": "Nguyen Van C - Updated", "role": "Admin" }`
* **Lệnh test cURL (ví dụ ID = 1):**
  ```bash
  curl -X PUT -H "Content-Type: application/json" -d "{\"name\":\"Nguyen Van C - Updated\",\"role\":\"Admin\"}" http://localhost:3000/api/users/1
  ```

### 5. Xóa User theo ID
* **Method:** `DELETE`
* **URL:** `http://localhost:3000/api/users/:id`
* **Lệnh test cURL (ví dụ ID = 2):**
  ```bash
  curl -X DELETE http://localhost:3000/api/users/2
  ```

---

## 💡 Điểm nổi bật của cấu trúc này
1. **Kiến trúc MVC rõ ràng**: Phân chia tuyệt đối giữa đường dẫn (Route), kiểm soát nghiệp vụ (Controller) và dữ liệu (Model).
2. **In-Memory Mock Database**: Không cần cài đặt MongoDB hay PostgreSQL, dự án có thể chạy trực tiếp chỉ bằng một mảng dữ liệu tạm thời.
3. **Dễ dàng chuyển đổi**: Khi bạn muốn kết nối database thật, bạn chỉ cần mở file `src/models/user.model.js` ra và viết lại các truy vấn bên trong Class `UserModel` bằng Mongoose, Prisma hoặc Sequelize. Toàn bộ controllers và routes hoàn toàn không bị ảnh hưởng!
4. **Middlewares tiện dụng**: Đã cài đặt sẵn log lịch sử request, kiểm tra 404 cho API và quản lý lỗi tập trung (Global Error Handling).
