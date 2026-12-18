import { useState } from 'react';
import styles from './Faq.module.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import Icon from '../Icon/Icon';

const faqs = [
  { q: 'Calio là gì?', a: 'Calio là hạ tầng đặt lịch giúp cá nhân và doanh nghiệp chia sẻ thời gian rảnh, để người khác đặt lịch hẹn mà không cần nhắn tin qua lại.' },
  { q: 'Calio khác gì so với các công cụ đặt lịch khác?', a: 'Calio linh hoạt, có thể tùy biến sâu, có API mở và có thể tự triển khai trên máy chủ riêng nếu bạn cần toàn quyền kiểm soát dữ liệu.' },
  { q: 'Calio có miễn phí không?', a: 'Có. Gói Miễn phí dành cho cá nhân với lịch hẹn không giới hạn. Các gói trả phí bổ sung tính năng cho đội nhóm và tổ chức.' },
  { q: 'Doanh nghiệp nhỏ có dùng được Calio không?', a: 'Hoàn toàn được. Bạn có thể bắt đầu chỉ trong vài phút và nâng cấp khi đội của bạn phát triển.' },
  { q: 'Những ngành nào đang dùng Calio?', a: 'Y tế, giáo dục, bán hàng, chăm sóc khách hàng, tuyển dụng và rất nhiều đội B2B khác.' },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className={styles.faq} id="faq">
      <div className={styles.faq__inner}>
        <SectionHeader badge="Hỏi đáp" title="Câu hỏi thường gặp" align="left" description="Không tìm thấy câu trả lời? Liên hệ đội hỗ trợ của chúng tôi." />
        <ul className={styles.faq__list}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className={`${styles.faq__item} ${isOpen ? styles['faq__item--open'] : ''}`} data-reveal style={{ '--reveal-delay': `${i * 60}ms` }}>
                <button className={styles.faq__question} onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  {f.q}
                  <span className={styles.faq__icon}><Icon name="plus" size={16} /></span>
                </button>
                <div className={styles.faq__answer}>
                  <div><p>{f.a}</p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
