import styles from './HowItWorks.module.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import Icon from '../Icon/Icon';

const steps = [
  {
    n: '01',
    title: 'Kết nối lịch của bạn',
    desc: 'Chúng tôi tự động kiểm tra lịch bận để khách chỉ đặt vào những khung giờ bạn còn trống.',
    visual: 'calendars',
  },
  {
    n: '02',
    title: 'Đặt thời gian rảnh',
    desc: 'Chọn giờ làm việc và giới hạn số cuộc hẹn mỗi ngày. Mọi thứ hoàn toàn do bạn quyết định.',
    visual: 'availability',
  },
  {
    n: '03',
    title: 'Chọn cách gặp mặt',
    desc: 'Gặp qua video, điện thoại hay trực tiếp. Liên kết cuộc họp được tạo tự động cho mỗi lịch hẹn.',
    visual: 'meeting',
  },
];

function Visual({ type }) {
  if (type === 'calendars') {
    return (
      <div className={styles['how-it-works__orbit']}>
        <span className={styles['how-it-works__center']}>Calio</span>
        {['calendar', 'mail', 'grid', 'globe'].map((ic, i) => (
          <span key={ic} className={styles['how-it-works__planet']} style={{ '--i': i }}>
            <Icon name={ic} size={16} />
          </span>
        ))}
      </div>
    );
  }
  if (type === 'availability') {
    return (
      <ul className={styles['how-it-works__availability']}>
        {['T2', 'T3', 'T4', 'T5', 'T6'].map((d, i) => (
          <li key={d} className={styles['how-it-works__row']} style={{ '--i': i }}>
            <span className={styles['how-it-works__switch']} />
            <span className={styles['how-it-works__dayname']}>{d}</span>
            <span className={styles['how-it-works__time']}>9:00</span>–<span className={styles['how-it-works__time']}>17:00</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className={styles['how-it-works__meeting']}>
      <div className={styles['how-it-works__screen']}>
        <span className={styles['how-it-works__face']} />
        <span className={styles['how-it-works__face']} />
      </div>
      <div className={styles['how-it-works__controls']}>
        {['video', 'phone', 'users'].map((ic) => <span key={ic}><Icon name={ic} size={14} /></span>)}
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className={styles['how-it-works']} id="how">
      <div className={styles['how-it-works__inner']}>
        <SectionHeader badge="Cách hoạt động" title="Với chúng tôi, hẹn lịch thật dễ dàng" description="Hiệu quả, linh hoạt và phù hợp với mọi người dùng, từ cá nhân đến doanh nghiệp lớn." />
        <div className={styles['how-it-works__grid']}>
          {steps.map((s, i) => (
            <article key={s.n} className={styles['how-it-works__card']} data-reveal style={{ '--reveal-delay': `${i * 120}ms` }}>
              <span className={styles['how-it-works__number']}>{s.n}</span>
              <h3 className={styles['how-it-works__title']}>{s.title}</h3>
              <p className={styles['how-it-works__desc']}>{s.desc}</p>
              <div className={styles['how-it-works__visual']}><Visual type={s.visual} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
