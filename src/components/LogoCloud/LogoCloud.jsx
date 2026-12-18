import styles from './LogoCloud.module.scss';

const logos = ['Northwind', 'Acme Corp', 'Globex', 'Umbrella', 'Initech', 'Hooli', 'Stark Labs', 'Vandelay', 'Pied Piper', 'Wayne Tech'];

export default function LogoCloud() {
  return (
    <section className={styles['logo-cloud']}>
      <p className={styles['logo-cloud__title']} data-reveal>Được tin dùng bởi hơn 20.000 tổ chức trên toàn thế giới</p>
      <div className={styles['logo-cloud__viewport']}>
        <div className={styles['logo-cloud__track']}>
          {[...logos, ...logos].map((l, i) => (
            <span key={i} className={styles['logo-cloud__logo']} aria-hidden={i >= logos.length}>
              <span className={styles['logo-cloud__mark']} />
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
