import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, variant = 'primary', size = 'md', href, onClick, type = 'button', className = '' }) => {
  const cls = [styles.btn, styles[`btn--${variant}`], styles[`btn--${size}`], className].join(' ');
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button type={type} className={cls} onClick={onClick}>{children}</button>;
};

export default Button;
