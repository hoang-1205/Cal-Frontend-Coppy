import { useMemo, useState } from 'react';
import styles from './BookingWidget.module.scss';
import Icon from '../Icon/Icon';

const weekdays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const durations = ['15p', '30p', '45p', '1g'];
const slots = ['9:00', '9:30', '10:00', '10:30', '11:00', '13:30', '14:00', '15:30', '16:00'];
const available = new Set([3, 4, 5, 9, 10, 11, 12, 16, 17, 18, 19, 23, 24, 25, 26, 30, 31]);

export default function BookingWidget() {
  const [day, setDay] = useState(18);
  const [duration, setDuration] = useState('30p');
  const [slot, setSlot] = useState(null);

  // Tháng 12/2026 bắt đầu vào Thứ Ba -> 1 ô trống
  const cells = useMemo(() => [...Array(1).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)], []);

  return (
    <div className={styles['booking-widget']}>
      <aside className={styles['booking-widget__profile']}>
        <div className={styles['booking-widget__avatar']}>MA</div>
        <p className={styles['booking-widget__host']}>Minh Anh</p>
        <h3 className={styles['booking-widget__event']}>Gặp gỡ trao đổi</h3>
        <p className={styles['booking-widget__desc']}>Cuộc gọi ngắn để tìm hiểu nhu cầu và cách chúng tôi có thể hỗ trợ.</p>
        <div className={styles['booking-widget__durations']}>
          <Icon name="clock" size={16} />
          {durations.map((d) => (
            <button
              key={d}
              onClick={() => setDuration(d)}
              className={`${styles['booking-widget__duration']} ${duration === d ? styles['booking-widget__duration--active'] : ''}`}
            >
              {d}
            </button>
          ))}
        </div>
        <p className={styles['booking-widget__meta']}><Icon name="video" size={16} /> Calio Video</p>
        <p className={styles['booking-widget__meta']}><Icon name="globe" size={16} /> Asia/Ho_Chi_Minh</p>
      </aside>

      <div className={styles['booking-widget__calendar']}>
        <div className={styles['booking-widget__month']}>
          <strong>Tháng 12</strong> <span>2026</span>
          <div className={styles['booking-widget__nav']}>
            <button aria-label="Tháng trước"><Icon name="chevronLeft" size={16} /></button>
            <button aria-label="Tháng sau"><Icon name="chevronRight" size={16} /></button>
          </div>
        </div>
        <div className={styles['booking-widget__grid']}>
          {weekdays.map((w) => <span key={w} className={styles['booking-widget__weekday']}>{w}</span>)}
          {cells.map((n, i) =>
            n === null ? <span key={`e${i}`} /> : (
              <button
                key={n}
                disabled={!available.has(n) && n !== 18}
                onClick={() => { setDay(n); setSlot(null); }}
                className={[
                  styles['booking-widget__day'],
                  available.has(n) || n === 18 ? styles['booking-widget__day--available'] : '',
                  day === n ? styles['booking-widget__day--selected'] : '',
                ].join(' ')}
              >
                {n}
                {n === 18 && <span className={styles['booking-widget__today']} />}
              </button>
            )
          )}
        </div>
      </div>

      <div className={styles['booking-widget__slots']}>
        <p className={styles['booking-widget__slots-title']}><strong>Ngày {day}</strong> tháng 12</p>
        <div key={day} className={styles['booking-widget__slot-list']}>
          {slots.map((s, i) => (
            <button
              key={s}
              style={{ '--i': i }}
              onClick={() => setSlot(s)}
              className={`${styles['booking-widget__slot']} ${slot === s ? styles['booking-widget__slot--selected'] : ''}`}
            >
              <span className={styles['booking-widget__slot-dot']} />
              {s}
              {slot === s && <span className={styles['booking-widget__confirm']}>Xác nhận</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
