import styles from './Hero.module.scss';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import BookingWidget from '../BookingWidget/BookingWidget';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.hero__glow} aria-hidden="true" />
      <div className={styles.hero__inner}>
        <div className={styles.hero__content}>
          <a href="#features" className={`${styles.hero__pill} ${styles['hero__animate']}`} style={{ '--d': '0ms' }}>
            <span className={styles['hero__pill-dot']} />
            Calio v5.0 đã ra mắt
            <Icon name="chevronRight" size={14} />
          </a>
          <h1 className={`${styles.hero__title} ${styles['hero__animate']}`} style={{ '--d': '80ms' }}>
            Cách tốt hơn để lên lịch các cuộc họp của bạn
          </h1>
          <p className={`${styles.hero__subtitle} ${styles['hero__animate']}`} style={{ '--d': '160ms' }}>
            Hạ tầng đặt lịch cho tất cả mọi người. Tập trung vào việc gặp gỡ, không phải qua lại tin nhắn để chốt giờ.
          </p>
          <div className={`${styles.hero__actions} ${styles['hero__animate']}`} style={{ '--d': '240ms' }}>
            <Button variant="primary" size="lg" href="#" className={styles['hero__google']}>
              <span className={styles['hero__google-logo']}>G</span> Đăng ký với Google
            </Button>
            <Button variant="secondary" size="lg" href="#" icon="chevronRight">Đăng ký bằng email</Button>
          </div>
          <p className={`${styles.hero__note} ${styles['hero__animate']}`} style={{ '--d': '300ms' }}>Không cần thẻ tín dụng</p>

          <div className={`${styles.hero__ratings} ${styles['hero__animate']}`} style={{ '--d': '360ms' }}>
            {['Trustpilot', 'Product Hunt', 'G2'].map((r) => (
              <div key={r} className={styles.hero__rating}>
                <span className={styles['hero__rating-stars']}>
                  {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" size={12} fill="currentColor" strokeWidth={0} />)}
                </span>
                <span className={styles['hero__rating-name']}>{r}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.hero__visual} ${styles['hero__animate']}`} style={{ '--d': '200ms' }}>
          <BookingWidget />
        </div>
      </div>
    </section>
  );
}
