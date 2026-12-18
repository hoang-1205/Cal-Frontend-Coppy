import styles from './SectionHeader.module.scss';

export default function SectionHeader({ badge, title, description, align = 'center', theme = 'light' }) {
  return (
    <div className={`${styles['section-header']} ${styles[`section-header--${align}`]} ${styles[`section-header--${theme}`]}`} data-reveal>
      {badge && <span className={styles['section-header__badge']}>{badge}</span>}
      <h2 className={styles['section-header__title']}>{title}</h2>
      {description && <p className={styles['section-header__description']}>{description}</p>}
    </div>
  );
}
