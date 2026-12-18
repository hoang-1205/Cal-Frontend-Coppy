import styles from './Developers.module.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import Icon from '../Icon/Icon';

const links = [
  { icon: 'code', title: 'Tài liệu', desc: 'Hướng dẫn bắt đầu nhanh' },
  { icon: 'zap', title: 'API v2', desc: 'REST API đầy đủ' },
  { icon: 'grid', title: 'Embeds', desc: 'Nhúng vào mọi website' },
  { icon: 'bell', title: 'Webhooks', desc: 'Tự động hóa theo sự kiện' },
  { icon: 'github', title: 'Mã nguồn', desc: 'Mã nguồn mở trên GitHub' },
  { icon: 'shield', title: 'Tự triển khai', desc: 'Chạy trên máy chủ riêng' },
];

const code = [
  ['k', 'const'], ['t', ' booking = '], ['k', 'await'], ['t', ' calio.bookings.'], ['f', 'create'], ['t', '({\n'],
  ['t', '  eventTypeId: '], ['n', '42'], ['t', ',\n'],
  ['t', '  start: '], ['s', '"2026-12-18T09:00:00+07:00"'], ['t', ',\n'],
  ['t', '  attendee: {\n'],
  ['t', '    name: '], ['s', '"Minh Anh"'], ['t', ',\n'],
  ['t', '    timeZone: '], ['s', '"Asia/Ho_Chi_Minh"'], ['t', '\n'],
  ['t', '  }\n'],
  ['t', '});'],
];

export default function Developers() {
  return (
    <section className={styles.developers} id="developers">
      <div className={styles.developers__inner}>
        <SectionHeader theme="dark" align="left" badge="Dành cho nhà phát triển" title="Xây dựng trên hạ tầng đặt lịch" description="API, SDK và embeds để bạn đưa đặt lịch vào sản phẩm của mình." />
        <div className={styles.developers__layout}>
          <div className={styles.developers__code} data-reveal>
            <div className={styles['developers__code-bar']}>
              <span /><span /><span />
              <em>booking.js</em>
            </div>
            <pre>
              <code>
                {code.map(([type, text], i) => (
                  <span key={i} className={styles[`developers__token--${type}`]}>{text}</span>
                ))}
                <span className={styles.developers__cursor} />
              </code>
            </pre>
          </div>
          <div className={styles.developers__links}>
            {links.map((l, i) => (
              <a key={l.title} href="#" className={styles.developers__link} data-reveal style={{ '--reveal-delay': `${i * 60}ms` }}>
                <Icon name={l.icon} size={18} />
                <span>
                  <strong>{l.title}</strong>
                  <small>{l.desc}</small>
                </span>
                <Icon name="arrowRight" size={16} className={styles.developers__arrow} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
