import styles from './Button.module.scss';
import Icon from '../Icon/Icon';

// variant: primary | secondary | ghost | light ; size: sm | md | lg
export default function Button({ children, variant = 'primary', size = 'md', href = '#', icon, block, className = '', ...rest }) {
  const cls = [
    styles.button,
    styles[`button--${variant}`],
    styles[`button--${size}`],
    block ? styles['button--block'] : '',
    className,
  ].join(' ');
  return (
    <a href={href} className={cls} {...rest}>
      <span className={styles.button__label}>{children}</span>
      {icon && <Icon name={icon} size={16} className={styles.button__icon} />}
    </a>
  );
}
