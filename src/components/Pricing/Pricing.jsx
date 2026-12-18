import { useState } from 'react';
import styles from './Pricing.module.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';

const plans = [
  { name: 'Miễn phí', price: { m: 0, y: 0 }, unit: 'mãi mãi', desc: 'Cho cá nhân mới bắt đầu.', cta: 'Bắt đầu', features: ['1 người dùng', 'Không giới hạn lịch hẹn', 'Kết nối lịch', 'Liên kết đặt lịch'] },
  { name: 'Đội nhóm', price: { m: 15, y: 12 }, unit: '/người/tháng', desc: 'Cho đội nhóm cần lịch chung.', cta: 'Dùng thử 14 ngày', popular: true, features: ['Mọi thứ của gói Miễn phí', 'Round-robin & tập thể', 'Quy trình tự động', 'Xóa thương hiệu Calio'] },
  { name: 'Tổ chức', price: { m: 37, y: 28 }, unit: '/người/tháng', desc: 'Cho tổ chức nhiều đội.', cta: 'Dùng thử 14 ngày', features: ['Mọi thứ của gói Đội nhóm', 'Tên miền riêng', 'Phân quyền nâng cao', 'Thống kê tổ chức'] },
  { name: 'Doanh nghiệp', price: null, unit: '', desc: 'Cho doanh nghiệp lớn.', cta: 'Liên hệ sales', features: ['SSO & SCIM', 'Cam kết SLA 99,9%', 'Hỗ trợ ưu tiên', 'Triển khai riêng'] },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <section className={styles.pricing} id="pricing">
      <div className={styles.pricing__inner}>
        <SectionHeader badge="Bảng giá" title="Giá đơn giản, minh bạch" description="Bắt đầu miễn phí. Nâng cấp khi đội của bạn lớn hơn." />

        <div className={styles.pricing__toggle} data-reveal>
          <span className={`${styles['pricing__toggle-thumb']} ${yearly ? styles['pricing__toggle-thumb--right'] : ''}`} />
          <button className={!yearly ? styles['pricing__toggle-btn--active'] : ''} onClick={() => setYearly(false)}>Hàng tháng</button>
          <button className={yearly ? styles['pricing__toggle-btn--active'] : ''} onClick={() => setYearly(true)}>Hàng năm <span className={styles.pricing__save}>-20%</span></button>
        </div>

        <div className={styles.pricing__grid}>
          {plans.map((p, i) => (
            <article key={p.name} className={`${styles.pricing__card} ${p.popular ? styles['pricing__card--popular'] : ''}`} data-reveal style={{ '--reveal-delay': `${i * 80}ms` }}>
              {p.popular && <span className={styles.pricing__badge}>Phổ biến nhất</span>}
              <h3 className={styles.pricing__name}>{p.name}</h3>
              <p className={styles.pricing__desc}>{p.desc}</p>
              <div className={styles.pricing__price}>
                {p.price ? (
                  <>
                    <strong key={yearly} className={styles['pricing__amount']}>${yearly ? p.price.y : p.price.m}</strong>
                    <span>{p.unit}</span>
                  </>
                ) : (
                  <strong className={styles['pricing__amount']}>Liên hệ</strong>
                )}
              </div>
              <Button variant={p.popular ? 'light' : 'primary'} block href="#">{p.cta}</Button>
              <ul className={styles.pricing__features}>
                {p.features.map((f) => <li key={f}><Icon name="check" size={16} /> {f}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
