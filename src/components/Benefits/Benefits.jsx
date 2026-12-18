import styles from './Benefits.module.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import Icon from '../Icon/Icon';

const benefits = [
  { icon: 'shield', title: 'Tránh quá tải cuộc họp', desc: 'Chỉ nhận lịch khi bạn thực sự rảnh. Đặt giới hạn số cuộc họp mỗi ngày, mỗi tuần, và thời gian nghỉ giữa các cuộc họp.', stat: '-32%', statLabel: 'cuộc họp dư thừa' },
  { icon: 'link', title: 'Nổi bật với liên kết riêng', desc: 'Một liên kết đặt lịch mang thương hiệu của bạn, gọn gàng và dễ nhớ: calio.vn/ten-cua-ban.', stat: '1 phút', statLabel: 'để tạo xong' },
  { icon: 'zap', title: 'Trải nghiệm đặt lịch mượt mà', desc: 'Khách thấy giờ trống theo múi giờ của họ, chọn và xác nhận chỉ trong vài giây, không cần tạo tài khoản.', stat: '3 bước', statLabel: 'để đặt lịch' },
  { icon: 'bell', title: 'Giảm vắng mặt nhờ nhắc lịch', desc: 'Gửi email và SMS nhắc nhở tự động trước cuộc hẹn, kèm liên kết đổi lịch nếu cần.', stat: '-60%', statLabel: 'tỉ lệ vắng mặt' },
];

export default function Benefits() {
  return (
    <section className={styles.benefits} id="enterprise">
      <div className={styles.benefits__inner}>
        <SectionHeader badge="Lợi ích" title="Thời gian của bạn, theo cách của bạn" description="Calio giúp bạn lấy lại hàng giờ mỗi tuần và mang lại trải nghiệm chuyên nghiệp cho khách hàng." />
        <div className={styles.benefits__grid}>
          {benefits.map((b, i) => (
            <article key={b.title} className={styles.benefits__card} data-reveal style={{ '--reveal-delay': `${(i % 2) * 120}ms` }}>
              <div className={styles.benefits__head}>
                <span className={styles.benefits__icon}><Icon name={b.icon} size={20} /></span>
                <div className={styles.benefits__stat}>
                  <strong>{b.stat}</strong>
                  <span>{b.statLabel}</span>
                </div>
              </div>
              <h3 className={styles.benefits__title}>{b.title}</h3>
              <p className={styles.benefits__desc}>{b.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
