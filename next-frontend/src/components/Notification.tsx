'use client';

import React, { useEffect, useState } from 'react';
import styles from './Notification.module.css';

interface NotificationProps {
  title?: string;
  message: string;
  type: 'success' | 'error';
  duration?: number;
  onClose: () => void;
}

export default function Notification({
  title,
  message,
  type,
  duration = 4000,
  onClose,
}: NotificationProps) {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose();
    }, 300); // Matches the slideOut animation duration (0.3s)
  };

  return (
    <div
      className={`${styles.notification} ${
        type === 'success' ? styles.success : styles.error
      } ${isLeaving ? styles.leaving : ''}`}
    >
      <div className={styles.iconWrapper}>
        {type === 'success' ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            width="20"
            height="20"
          >
            <path
              fillRule="evenodd"
              d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.74-5.24z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            width="20"
            height="20"
          >
            <path
              fillRule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 10-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.title}>
          {title || (type === 'success' ? 'Thành công' : 'Thất bại')}
        </div>
        <div className={styles.message}>{message}</div>
      </div>
      <button onClick={handleClose} className={styles.closeButton} aria-label="Đóng">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
          width="14"
          height="14"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

// Container for managing multiple notifications (placed at the top-level layout)
interface NotificationContainerProps {
  notifications: Array<{
    id: string;
    title?: string;
    message: string;
    type: 'success' | 'error';
  }>;
  onRemove: (id: string) => void;
}

export function NotificationContainer({
  notifications,
  onRemove,
}: NotificationContainerProps) {
  return (
    <div className={styles.notificationContainer}>
      {notifications.map((notif) => (
        <Notification
          key={notif.id}
          title={notif.title}
          message={notif.message}
          type={notif.type}
          onClose={() => onRemove(notif.id)}
        />
      ))}
    </div>
  );
}
