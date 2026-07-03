'use client';

import React, { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';
import { apiRequest } from '../../services/api';
import { NotificationContainer } from '../../components/Notification';

interface NotificationItem {
  id: string;
  type: 'success' | 'error';
  message: string;
  title?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const addNotification = (type: 'success' | 'error', message: string, title?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setNotifications((prev) => [...prev, { id, type, message, title }]);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const triggerShake = () => {
    setShouldShake(true);
    setTimeout(() => {
      setShouldShake(false);
    }, 500); // Animation duration is 0.5s
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (isLoading) return;

    // Client-side quick validations
    if (!email) {
      addNotification('error', 'Vui lòng nhập địa chỉ email.');
      triggerShake();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      addNotification('error', 'Địa chỉ email không đúng định dạng.');
      triggerShake();
      return;
    }

    if (!password) {
      addNotification('error', 'Vui lòng nhập mật khẩu.');
      triggerShake();
      return;
    }

    if (password.length < 6) {
      addNotification('error', 'Mật khẩu phải chứa ít nhất 6 ký tự.');
      triggerShake();
      return;
    }

    setIsLoading(true);

    try {
      // Gọi API NestJS đăng nhập
      const response = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      addNotification('success', 'Đăng nhập thành công! Đang chuyển hướng...', 'Chào mừng bạn');
      
      // Lưu trữ token và thông tin người dùng
      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('user', JSON.stringify(response.user));
      }

      // Đợi 1 giây để người dùng thấy thông báo thành công đẹp mắt
      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);
    } catch (err: any) {
      addNotification('error', err.message || 'Email hoặc mật khẩu không chính xác.');
      triggerShake();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.loginWrapper}>
      {/* Background Mesh Orbs */}
      <div className="meshBackground">
        <div className="meshOrb orb1"></div>
        <div className="meshOrb orb2"></div>
        <div className="meshOrb orb3"></div>
      </div>

      {/* Floating Notifications */}
      <NotificationContainer
        notifications={notifications}
        onRemove={removeNotification}
      />

      {/* Glassmorphic Login Card */}
      <div className={`${styles.loginCard} ${shouldShake ? styles.shake : ''}`}>
        <div className={styles.header}>
          <h1 className={styles.title}>Đăng Nhập</h1>
          <p className={styles.subtitle}>Kết nối và quản lý hệ thống của bạn</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {/* Email Input Group */}
          <div className={styles.inputGroup}>
            <input
              type="email"
              id="email"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.inputField}
              disabled={isLoading}
              required
            />
            <label htmlFor="email" className={styles.inputLabel}>
              Địa chỉ Email
            </label>
          </div>

          {/* Password Input Group */}
          <div className={styles.inputGroup}>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${styles.inputField} ${styles.passwordField}`}
              disabled={isLoading}
              required
            />
            <label htmlFor="password" className={styles.inputLabel}>
              Mật khẩu
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={styles.togglePasswordBtn}
              tabIndex={-1}
              aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiển thị mật khẩu'}
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  width="20"
                  height="20"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  width="20"
                  height="20"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className={styles.spinner}></div>
                Đang xử lý...
              </>
            ) : (
              'Đăng Nhập'
            )}
          </button>
        </form>

        <div className={styles.footer}>
          <span>Chưa có tài khoản? </span>
          <a href="#" className={styles.footerLink} onClick={(e) => e.preventDefault()}>
            Đăng ký ngay
          </a>
        </div>
      </div>
    </div>
  );
}
