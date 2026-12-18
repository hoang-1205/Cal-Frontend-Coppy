import { useState } from 'react';
import styles from './AnnouncementBar.module.scss';
import Icon from '../Icon/Icon';

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className={styles['announcement-bar']}>
      <a href="#features" className={styles['announcement-bar__link']}>
        <span className={styles['announcement-bar__tag']}>Mới</span>
        <span className={styles['announcement-bar__text']}>Ra mắt Calio AI: trợ lý điện thoại tự đặt lịch hẹn cho bạn</span>
        <Icon name="arrowRight" size={14} className={styles['announcement-bar__arrow']} />
      </a>
      <button className={styles['announcement-bar__close']} onClick={() => setOpen(false)} aria-label="Đóng thông báo">
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
