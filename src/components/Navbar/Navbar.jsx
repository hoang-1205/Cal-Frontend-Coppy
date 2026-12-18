import { useEffect, useState } from 'react';
import styles from './Navbar.module.scss';
import Icon from '../Icon/Icon';
import Button from '../Button/Button';

const solutions = [
  { icon: 'users', title: 'Cho cá nhân', desc: 'Đặt lịch đơn giản cho freelancer' },
  { icon: 'grid', title: 'Cho đội nhóm', desc: 'Round-robin và lịch tập thể' },
  { icon: 'shield', title: 'Cho doanh nghiệp', desc: 'SSO, bảo mật và tuân thủ' },
  { icon: 'phone', title: 'Calio AI', desc: 'Trợ lý gọi điện đặt lịch tự động' },
];

const links = [
  { label: 'Giải pháp', dropdown: solutions },
  { label: 'Doanh nghiệp', href: '#enterprise' },
  { label: 'Nhà phát triển', href: '#developers' },
  { label: 'Khách hàng', href: '#stories' },
  { label: 'Bảng giá', href: '#pricing' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDrop, setMobileDrop] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles['navbar--scrolled'] : ''}`}>
      <nav className={styles.navbar__inner}>
        <a href="#" className={styles.navbar__logo}>Calio<span className={styles['navbar__logo-dot']}>.</span></a>

        <ul className={styles.navbar__menu}>
          {links.map((l) => (
            <li key={l.label} className={styles.navbar__item}>
              {l.dropdown ? (
                <>
                  <button className={styles.navbar__link}>
                    {l.label} <Icon name="chevronDown" size={14} className={styles.navbar__chevron} />
                  </button>
                  <div className={styles.navbar__dropdown}>
                    {l.dropdown.map((d) => (
                      <a key={d.title} href="#features" className={styles['navbar__dropdown-item']}>
                        <span className={styles['navbar__dropdown-icon']}><Icon name={d.icon} size={18} /></span>
                        <span>
                          <strong className={styles['navbar__dropdown-title']}>{d.title}</strong>
                          <span className={styles['navbar__dropdown-desc']}>{d.desc}</span>
                        </span>
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a href={l.href} className={styles.navbar__link}>{l.label}</a>
              )}
            </li>
          ))}
        </ul>

        <div className={styles.navbar__actions}>
          <Button variant="ghost" size="sm" href="#">Đăng nhập</Button>
          <Button variant="primary" size="sm" href="#" icon="chevronRight">Bắt đầu</Button>
        </div>

        <button
          className={`${styles.navbar__toggle} ${menuOpen ? styles['navbar__toggle--open'] : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Mở menu"
          aria-expanded={menuOpen}
        >
          <span /><span />
        </button>
      </nav>

      <div className={`${styles.navbar__mobile} ${menuOpen ? styles['navbar__mobile--open'] : ''}`}>
        <ul className={styles['navbar__mobile-list']}>
          {links.map((l, i) => (
            <li key={l.label} className={styles['navbar__mobile-item']} style={{ '--i': i }}>
              {l.dropdown ? (
                <>
                  <button className={styles['navbar__mobile-link']} onClick={() => setMobileDrop((v) => !v)}>
                    {l.label}
                    <Icon name="chevronDown" size={18} className={`${styles.navbar__chevron} ${mobileDrop ? styles['navbar__chevron--open'] : ''}`} />
                  </button>
                  <div className={`${styles['navbar__mobile-sub']} ${mobileDrop ? styles['navbar__mobile-sub--open'] : ''}`}>
                    <div>
                      {l.dropdown.map((d) => (
                        <a key={d.title} href="#features" onClick={close} className={styles['navbar__mobile-sublink']}>
                          <Icon name={d.icon} size={16} /> {d.title}
                        </a>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <a href={l.href} onClick={close} className={styles['navbar__mobile-link']}>{l.label}</a>
              )}
            </li>
          ))}
        </ul>
        <div className={styles['navbar__mobile-actions']}>
          <Button variant="secondary" size="lg" block href="#">Đăng nhập</Button>
          <Button variant="primary" size="lg" block href="#">Bắt đầu miễn phí</Button>
        </div>
      </div>
    </header>
  );
}
