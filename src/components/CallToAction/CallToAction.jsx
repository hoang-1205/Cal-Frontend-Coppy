import styles from './CallToAction.module.scss';
import Button from '../Button/Button';

export default function CallToAction() {
  return (
    <section className={styles['call-to-action']}>
      <div className={styles['call-to-action__inner']} data-reveal>
        <div className={styles['call-to-action__box']}>
          <div className={styles['call-to-action__shine']} aria-hidden="true" />
          <h2 className={styles['call-to-action__title']}>Bắt đầu đặt lịch thông minh ngay hôm nay</h2>
          <p className={styles['call-to-action__text']}>Miễn phí cho cá nhân. Thiết lập chỉ trong 1 phút.</p>
          <div className={styles['call-to-action__actions']}>
            <Button variant="light" size="lg" href="#" icon="chevronRight">Bắt đầu miễn phí</Button>
            <Button variant="ghost" size="lg" href="#" className={styles['call-to-action__ghost']}>Liên hệ sales</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
