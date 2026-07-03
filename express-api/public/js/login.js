document.addEventListener('DOMContentLoaded', () => {
  // Select DOM Elements
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const eyeIcon = document.getElementById('eyeIcon');
  
  const submitBtn = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');
  const btnSpinner = document.getElementById('btnSpinner');
  
  const loginCard = document.getElementById('loginCard');
  const dashboardCard = document.getElementById('dashboardCard');
  
  const notificationBox = document.getElementById('notificationBox');
  const notifIcon = document.getElementById('notifIcon');
  const notifText = document.getElementById('notifText');

  // Dashboard Elements
  const profileName = document.getElementById('profileName');
  const profileEmail = document.getElementById('profileEmail');
  const profileRole = document.getElementById('profileRole');
  const profileToken = document.getElementById('profileToken');
  const profileTime = document.getElementById('profileTime');
  const userInitial = document.getElementById('userInitial');
  const copyTokenBtn = document.getElementById('copyTokenBtn');
  const logoutBtn = document.getElementById('logoutBtn');

  // ==========================================
  // 1. CHỨC NĂNG ẨN/HIỆN MẬT KHẨU
  // ==========================================
  togglePasswordBtn.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Đổi Icon mắt mở/đóng
    if (type === 'text') {
      eyeIcon.setAttribute('data-lucide', 'eye-off');
    } else {
      eyeIcon.setAttribute('data-lucide', 'eye');
    }
    lucide.createIcons(); // Re-render icon
  });

  // ==========================================
  // 2. CLIENT-SIDE VALIDATION
  // ==========================================
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const showInputError = (inputEl, errorElId, msg) => {
    const group = inputEl.closest('.input-group');
    group.classList.add('invalid');
    document.getElementById(errorElId).textContent = msg;
  };

  const clearInputError = (inputEl) => {
    const group = inputEl.closest('.input-group');
    group.classList.remove('invalid');
  };

  // Lắng nghe sự kiện người dùng nhập liệu để xóa lỗi đỏ ngay lập tức
  emailInput.addEventListener('input', () => clearInputError(emailInput));
  passwordInput.addEventListener('input', () => clearInputError(passwordInput));

  // ==========================================
  // 3. THÔNG BÁO HỆ THỐNG (NOTIFICATION)
  // ==========================================
  const showNotification = (type, message) => {
    notificationBox.className = `notification-box show ${type}`;
    notifText.textContent = message;
    
    // Đổi Icon tương ứng
    if (type === 'success') {
      notifIcon.setAttribute('data-lucide', 'check-circle-2');
    } else if (type === 'error') {
      notifIcon.setAttribute('data-lucide', 'alert-triangle');
    } else {
      notifIcon.setAttribute('data-lucide', 'info');
    }
    lucide.createIcons();
  };

  const hideNotification = () => {
    notificationBox.className = 'notification-box';
  };

  // ==========================================
  // 4. XỬ LÝ SUBMIT FORM (ĐĂNG NHẬP API)
  // ==========================================
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideNotification();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let isValid = true;

    // Validate email phía client
    if (!email) {
      showInputError(emailInput, 'emailError', 'Vui lòng cung cấp địa chỉ Email.');
      isValid = false;
    } else if (!validateEmail(email)) {
      showInputError(emailInput, 'emailError', 'Định dạng Email không hợp lệ.');
      isValid = false;
    }

    // Validate mật khẩu phía client
    if (!password) {
      showInputError(passwordInput, 'passwordError', 'Vui lòng cung cấp mật khẩu.');
      isValid = false;
    } else if (password.length < 6) {
      showInputError(passwordInput, 'passwordError', 'Mật khẩu phải chứa ít nhất 6 ký tự.');
      isValid = false;
    }

    if (!isValid) return;

    // Kích hoạt trạng thái loading cho nút bấm
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    emailInput.disabled = true;
    passwordInput.disabled = true;

    try {
      // Gửi API tới Backend Express
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      // Đăng nhập THẤT BẠI
      if (!response.ok) {
        throw new Error(result.message || 'Lỗi xác thực không xác định.');
      }

      // Đăng nhập THÀNH CÔNG
      showNotification('success', result.message || 'Đăng nhập thành công!');
      
      // Đổ dữ liệu vào trang Dashboard
      profileName.textContent = result.data.name;
      profileEmail.textContent = result.data.email;
      profileRole.textContent = result.data.role;
      profileToken.textContent = result.token;
      
      // Chữ cái đại diện avatar
      userInitial.textContent = result.data.name.charAt(0).toUpperCase();

      // Định dạng thời gian đăng nhập
      const now = new Date();
      profileTime.textContent = now.toLocaleDateString('vi-VN', {
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      // Hiệu ứng chuyển cảnh đẹp mắt
      setTimeout(() => {
        // Mờ dần thẻ login
        loginCard.classList.add('hidden');
        
        // Hiện mượt mà thẻ dashboard
        setTimeout(() => {
          dashboardCard.classList.remove('hidden');
          // Khởi tạo lại icon của dashboard
          lucide.createIcons();
        }, 300);
      }, 1000);

    } catch (error) {
      // Rung card khi có lỗi
      loginCard.classList.add('shake-animation');
      setTimeout(() => {
        loginCard.classList.remove('shake-animation');
      }, 500);

      showNotification('error', error.message);
    } finally {
      // Hủy bỏ trạng thái loading
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      emailInput.disabled = false;
      passwordInput.disabled = false;
    }
  });

  // ==========================================
  // 5. SAO CHÉP TOKEN
  // ==========================================
  copyTokenBtn.addEventListener('click', () => {
    const token = profileToken.textContent;
    navigator.clipboard.writeText(token).then(() => {
      // Đổi icon sang checkmark khi copy thành công
      const copyIconEl = copyTokenBtn.querySelector('svg');
      copyIconEl.setAttribute('data-lucide', 'check');
      copyIconEl.style.color = 'var(--success)';
      lucide.createIcons();

      setTimeout(() => {
        copyIconEl.setAttribute('data-lucide', 'copy');
        copyIconEl.style.color = '';
        lucide.createIcons();
      }, 2000);
    }).catch(err => {
      console.error('Không thể sao chép token:', err);
    });
  });

  // ==========================================
  // 6. ĐĂNG XUẤT (QUAY LẠI TRANG LOGIN)
  // ==========================================
  logoutBtn.addEventListener('click', () => {
    // Ẩn dashboard
    dashboardCard.classList.add('hidden');
    
    // Xóa dữ liệu form
    loginForm.reset();
    clearInputError(emailInput);
    clearInputError(passwordInput);
    hideNotification();

    // Hiện lại trang đăng nhập
    setTimeout(() => {
      loginCard.classList.remove('hidden');
    }, 300);
  });
});
