import styles from './Footer.module.scss';
import Icon from '../Icon/Icon';

const columns = [
  { title: 'Sản phẩm', links: ['Tính năng', 'Bảng giá', 'Ứng dụng', 'Calio AI', 'Nhật ký cập nhật'] },
  { title: 'Giải pháp', links: ['Cá nhân', 'Đội nhóm', 'Doanh nghiệp', 'Y tế', 'Giáo dục'] },
  { title: 'Nhà phát triển', links: ['Tài liệu', 'API v2', 'Embeds', 'Webhooks', 'Tự triển khai'] },
  { title: 'Công ty', links: ['Về chúng tôi', 'Blog', 'Tuyển dụng', 'Liên hệ', 'Bảo mật'] },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div className={styles.footer__brand}>
          <a href="#" className={styles.footer__logo}>Calio<span>.</span></a>
          <p className={styles.footer__tagline}>Hạ tầng đặt lịch cho tất cả mọi người.</p>
          <div className={styles.footer__social}>
            {['github', 'mail', 'globe'].map((s) => (
              <a key={s} href="#" aria-label={s} className={styles['footer__social-link']}><Icon name={s} size={16} /></a>
            ))}
          </div>
          <span className={styles.footer__status}><span className={styles['footer__status-dot']} />Mọi hệ thống hoạt động bình thường</span>
        </div>
        <div className={styles.footer__columns}>
          {columns.map((c) => (
            <div key={c.title} className={styles.footer__column}>
              <h4 className={styles['footer__column-title']}>{c.title}</h4>
              <ul>
                {c.links.map((l) => <li key={l}><a href="#" className={styles.footer__link}>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.footer__bottom}>
        <span>© 2026 Calio. Bảo lưu mọi quyền.</span>
        <span className={styles['footer__bottom-links']}><a href="#">Điều khoản</a><a href="#">Quyền riêng tư</a><a href="#">Cookie</a></span>
      </div>
    </footer>
  );
}
