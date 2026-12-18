import styles from './CustomerStories.module.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import Icon from '../Icon/Icon';

const stories = [
  { company: 'Northwind', quote: 'Trang đặt lịch tải từ 12 giây xuống dưới 2 giây, đội sales tiết kiệm hơn 6.000 giờ mỗi tuần.', stat: '6.000+', label: 'giờ tiết kiệm/tuần', featured: true },
  { company: 'Globex', quote: 'Hơn 10 triệu cuộc gọi mỗi tháng được điều phối mà không cần thêm nhân sự.', stat: '10M+', label: 'cuộc gọi/tháng' },
  { company: 'Initech', quote: 'Hiệu quả buổi demo tăng 50% ở hơn 40 quốc gia.', stat: '+50%', label: 'hiệu quả demo' },
  { company: 'Hooli', quote: 'Tỉ lệ chuyển đổi phỏng vấn tăng từ 20% lên 85%.', stat: '85%', label: 'chuyển đổi' },
  { company: 'Vandelay', quote: 'Tiết kiệm 24 giờ việc hành chính mỗi tháng cho cả đội.', stat: '24h', label: 'mỗi tháng' },
];

export default function CustomerStories() {
  return (
    <section className={styles['customer-stories']} id="stories">
      <div className={styles['customer-stories__inner']}>
        <SectionHeader badge="Câu chuyện khách hàng" title="Được yêu thích bởi các đội nhóm hàng đầu" description="Xem cách các công ty dùng Calio để tăng tốc và mở rộng quy mô." />
        <div className={styles['customer-stories__grid']}>
          {stories.map((s, i) => (
            <a
              key={s.company}
              href="#"
              className={`${styles['customer-stories__card']} ${s.featured ? styles['customer-stories__card--featured'] : ''}`}
              data-reveal
              style={{ '--reveal-delay': `${i * 80}ms` }}
            >
              <span className={styles['customer-stories__company']}><span className={styles['customer-stories__mark']} />{s.company}</span>
              <p className={styles['customer-stories__quote']}>“{s.quote}”</p>
              <div className={styles['customer-stories__footer']}>
                <div className={styles['customer-stories__stat']}>
                  <strong>{s.stat}</strong>
                  <span>{s.label}</span>
                </div>
                <span className={styles['customer-stories__more']}>Đọc câu chuyện <Icon name="arrowRight" size={14} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
