import styles from './Features.module.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import Icon from '../Icon/Icon';

const features = [
  { icon: 'card', title: 'Nhận thanh toán', desc: 'Thu phí cho thời gian của bạn với tích hợp thanh toán trực tuyến.' },
  { icon: 'video', title: 'Video tích hợp sẵn', desc: 'Họp video ngay trên nền tảng, không cần ứng dụng bên thứ ba.' },
  { icon: 'link', title: 'Liên kết ngắn gọn', desc: 'Mỗi loại sự kiện có một liên kết riêng, dễ nhớ, dễ chia sẻ.' },
  { icon: 'lock', title: 'Ưu tiên quyền riêng tư', desc: 'Dữ liệu của bạn thuộc về bạn. Mã hóa và tuân thủ GDPR.' },
  { icon: 'globe', title: 'Hơn 65 ngôn ngữ', desc: 'Khách đặt lịch bằng ngôn ngữ của họ, ở bất kỳ múi giờ nào.' },
  { icon: 'code', title: 'Nhúng dễ dàng', desc: 'Đặt trang đặt lịch vào website chỉ với vài dòng mã.' },
  { icon: 'grid', title: 'Mọi ứng dụng bạn yêu thích', desc: 'Kết nối với hơn 100 ứng dụng: lịch, CRM, video, thanh toán.' },
  { icon: 'palette', title: 'Tùy biến đơn giản', desc: 'Đổi màu thương hiệu, logo và giao diện chỉ trong vài cú nhấp.' },
];

const more = [
  'Round-robin', 'Biểu mẫu điều hướng', 'Quy trình tự động', 'Lịch chồng lớp', 'Thời gian đệm', 'Sự kiện định kỳ',
  'Số chỗ ngồi', 'Câu hỏi đặt lịch', 'Họp tức thì', 'Chế độ vắng mặt', 'Liên kết riêng tư', 'Liên kết nhóm động',
  'Ghi âm & phiên âm', 'Đội nhóm & tổ chức', 'Phân quyền', 'Nhật ký kiểm tra', 'Tên miền riêng', 'Thống kê',
  'API v2', 'Webhooks', 'Yêu cầu xác nhận', 'Nhiều thời lượng', 'Phí vắng mặt', 'SSO & SCIM',
];

export default function Features() {
  const half = Math.ceil(more.length / 2);
  const rows = [more.slice(0, half), more.slice(half)];
  return (
    <section className={styles.features} id="features">
      <div className={styles.features__inner}>
        <SectionHeader badge="Tính năng" title="Ứng dụng đặt lịch đa năng của bạn" description="Phát hiện vô số tính năng giúp công việc của bạn đơn giản hơn mỗi ngày." />
        <div className={styles.features__grid}>
          {features.map((f, i) => (
            <article key={f.title} className={styles.features__card} data-reveal style={{ '--reveal-delay': `${(i % 4) * 80}ms` }}>
              <span className={styles.features__icon}><Icon name={f.icon} size={20} /></span>
              <h3 className={styles.features__title}>{f.title}</h3>
              <p className={styles.features__desc}>{f.desc}</p>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.features__more} data-reveal>
        <h3 className={styles['features__more-title']}>...và còn rất nhiều nữa!</h3>
        {rows.map((row, r) => (
          <div key={r} className={styles.features__marquee}>
            <div className={`${styles.features__track} ${r === 1 ? styles['features__track--reverse'] : ''}`}>
              {[...row, ...row].map((m, i) => (
                <span key={i} className={styles.features__chip}><Icon name="check" size={14} /> {m}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
