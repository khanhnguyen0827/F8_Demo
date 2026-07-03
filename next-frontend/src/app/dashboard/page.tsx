'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './dashboard.module.css';
import { apiRequest } from '../../services/api';
import { NotificationContainer } from '../../components/Notification';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
}

interface NotificationItem {
  id: string;
  type: 'success' | 'error';
  message: string;
  title?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [token, setToken] = useState<string>('');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  // Modal Control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPassword, setFormPassword] = useState('');
  const [formRole, setFormRole] = useState<'admin' | 'user'>('user');
  const [formSubmitting, setFormSubmitting] = useState(false);

  const addNotification = (type: 'success' | 'error', message: string, title?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setNotifications((prev) => [...prev, { id, type, message, title }]);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Auth Protection and Fetching Data
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('accessToken');
      const storedUser = localStorage.getItem('user');

      if (!storedToken || !storedUser) {
        router.push('/login');
        return;
      }

      setCurrentUser(JSON.parse(storedUser));
      setToken(storedToken);
      fetchUsers();
    }
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await apiRequest('/users');
      if (response && response.success && Array.isArray(response.data)) {
        setUsers(response.data);
      } else {
        setUsers([]);
      }
    } catch (err: any) {
      addNotification('error', err.message || 'Không thể tải danh sách người dùng.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
    }
    addNotification('success', 'Đã đăng xuất hệ thống.');
    setTimeout(() => {
      router.push('/login');
    }, 800);
  };

  const handleCopyToken = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(token);
      addNotification('success', 'Đã sao chép token JWT vào clipboard!');
    }
  };

  const openCreateModal = () => {
    setModalMode('create');
    setSelectedUser(null);
    setFormName('');
    setFormEmail('');
    setFormPassword('');
    setFormRole('user');
    setIsModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setModalMode('edit');
    setSelectedUser(user);
    setFormName(user.name);
    setFormEmail(user.email);
    setFormPassword(''); // Keep password blank unless changing
    setFormRole(user.role);
    setIsModalOpen(true);
  };

  const handleDeleteUser = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa thành viên này không?')) return;

    try {
      await apiRequest(`/users/${id}`, {
        method: 'DELETE',
      });
      addNotification('success', 'Xóa thành viên thành công!');
      fetchUsers();
    } catch (err: any) {
      addNotification('error', err.message || 'Xóa thành viên thất bại.');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);

    try {
      if (modalMode === 'create') {
        // Validate password for new user
        if (!formPassword) {
          throw new Error('Mật khẩu là bắt buộc khi tạo tài khoản mới.');
        }

        await apiRequest('/users', {
          method: 'POST',
          body: JSON.stringify({
            name: formName,
            email: formEmail,
            password: formPassword,
            role: formRole,
          }),
        });

        addNotification('success', `Tạo thành viên "${formName}" thành công!`);
      } else {
        // Update user
        const updateBody: any = {
          name: formName,
          email: formEmail,
          role: formRole,
        };
        if (formPassword) {
          updateBody.password = formPassword;
        }

        await apiRequest(`/users/${selectedUser?.id}`, {
          method: 'PUT',
          body: JSON.stringify(updateBody),
        });

        addNotification('success', `Cập nhật thành viên "${formName}" thành công!`);
      }

      setIsModalOpen(false);
      fetchUsers();
    } catch (err: any) {
      addNotification('error', err.message || 'Đã xảy ra lỗi khi lưu thông tin.');
    } finally {
      setFormSubmitting(false);
    }
  };

  if (!currentUser) {
    return (
      <div className={styles.dashboardWrapper}>
        <div className="meshBackground">
          <div className="meshOrb orb1"></div>
          <div className="meshOrb orb2"></div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '20%', color: '#fff' }}>
          Đang xác thực thông tin...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboardWrapper}>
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

      <div className={styles.dashboardContainer}>
        {/* Navigation Bar */}
        <nav className={styles.navbar}>
          <div className={styles.logoArea}>
            <div className={styles.logoIcon}>F8</div>
            <span className={styles.logoText}>Admin Central</span>
          </div>
          <button onClick={handleLogout} className={styles.logoutButton}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              width="18"
              height="18"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
              />
            </svg>
            Đăng xuất
          </button>
        </nav>

        {/* Dashboard Content Grid */}
        <div className={styles.grid}>
          {/* Left Panel: Profile Detail */}
          <div className={styles.glassCard}>
            <div className={styles.profileSection}>
              <div className={styles.avatar}>
                {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <h2 className={styles.profileName}>{currentUser.name || 'Quản trị viên'}</h2>
              <p className={styles.profileEmail}>{currentUser.email}</p>
              <span
                className={`${styles.badge} ${
                  currentUser.role === 'admin' ? styles.badgeAdmin : styles.badgeUser
                }`}
              >
                {currentUser.role}
              </span>
            </div>

            <div className={styles.tokenSection}>
              <span className={styles.tokenLabel}>Token JWT mô phỏng</span>
              <div className={styles.tokenBox}>
                <span className={styles.tokenText}>{token}</span>
                <button
                  onClick={handleCopyToken}
                  className={styles.copyButton}
                  title="Sao chép Token"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    width="16"
                    height="16"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H5.25m11.9-3.664A2.251 2.251 0 0015 2.25h-1.5a2.251 2.251 0 00-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5h.75m-.75 3h.75m-.75 3h.75m-.75 3h.75m3-9h.75m-.75 3h.75m-.75 3h.75m-.75 3h.75M19.5 7.875v10.125c0 .621-.504 1.125-1.125 1.125H12a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125h6.375c.621 0 1.125.504 1.125 1.125z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: CRUD User Table */}
          <div className={styles.glassCard}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Danh Sách Thành Viên</h2>
              <button onClick={openCreateModal} className={styles.btnPrimary}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                  width="16"
                  height="16"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Thêm Mới
              </button>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                Đang tải danh sách thành viên từ NestJS...
              </div>
            ) : users.length === 0 ? (
              <div className={styles.emptyState}>
                Chưa có thành viên nào trong hệ thống. Hãy nhấp "Thêm Mới".
              </div>
            ) : (
              <div className={styles.userGrid}>
                {users.map((user) => (
                  <div key={user.id} className={styles.userCard}>
                    <div className={styles.userInfo}>
                      <div className={styles.userAvatar}>
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className={styles.userDetails}>
                        <div className={styles.userName}>{user.name}</div>
                        <div className={styles.userEmail}>{user.email}</div>
                      </div>
                    </div>

                    <div className={styles.userMeta}>
                      <span
                        className={`${styles.badge} ${
                          user.role === 'admin' ? styles.badgeAdmin : styles.badgeUser
                        }`}
                      >
                        {user.role}
                      </span>

                      <div className={styles.userActions}>
                        <button
                          onClick={() => openEditModal(user)}
                          className={`${styles.actionBtn} ${styles.btnEdit}`}
                          title="Sửa thông tin"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            width="14"
                            height="14"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className={`${styles.actionBtn} ${styles.btnDelete}`}
                          title="Xóa thành viên"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            width="14"
                            height="14"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CRUD Popup Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3 className={styles.modalTitle}>
              {modalMode === 'create' ? 'Thêm Thành Viên Mới' : 'Cập Nhật Thành Viên'}
            </h3>

            <form onSubmit={handleFormSubmit} className={styles.modalForm}>
              <div className={styles.modalFormGroup}>
                <label className={styles.formLabel}>Họ và tên</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className={styles.formInput}
                  placeholder="Ví dụ: Nguyễn Văn A"
                  required
                  disabled={formSubmitting}
                />
              </div>

              <div className={styles.modalFormGroup}>
                <label className={styles.formLabel}>Địa chỉ Email</label>
                <input
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className={styles.formInput}
                  placeholder="email@example.com"
                  required
                  disabled={formSubmitting}
                />
              </div>

              <div className={styles.modalFormGroup}>
                <label className={styles.formLabel}>
                  Mật khẩu {modalMode === 'edit' && '(Để trống nếu giữ nguyên)'}
                </label>
                <input
                  type="password"
                  value={formPassword}
                  onChange={(e) => setFormPassword(e.target.value)}
                  className={styles.formInput}
                  placeholder="Tối thiểu 6 ký tự"
                  required={modalMode === 'create'}
                  disabled={formSubmitting}
                />
              </div>

              <div className={styles.modalFormGroup}>
                <label className={styles.formLabel}>Phân quyền</label>
                <select
                  value={formRole}
                  onChange={(e: any) => setFormRole(e.target.value)}
                  className={styles.formSelect}
                  disabled={formSubmitting}
                >
                  <option value="user">User (Thành viên)</option>
                  <option value="admin">Admin (Quản trị viên)</option>
                </select>
              </div>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={styles.btnSecondary}
                  disabled={formSubmitting}
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className={styles.btnPrimary}
                  disabled={formSubmitting}
                >
                  {formSubmitting ? 'Đang xử lý...' : 'Lưu lại'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
