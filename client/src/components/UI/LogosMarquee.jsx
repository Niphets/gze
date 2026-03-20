import React from 'react';
import styles from './LogosMarquee.module.css';
import Icon from './Icon';

const logos = [
  { name: 'landmark', label: 'Central Bank' },
  { name: 'shield-check', label: 'Customs Admin' },
  { name: 'globe', label: 'Global Trade' },
  { name: 'factory', label: 'Industrial Hub' },
  { name: 'handshake', label: 'Trade Partner' },
  { name: 'award', label: 'Certified' },
];

const LogosMarquee = () => {
  // Triple the logos for a seamless loop
  const displayLogos = [...logos, ...logos, ...logos];

  return (
    <div className={styles.marqueeContainer}>
      <div className={styles.marqueeTrack}>
        {displayLogos.map((logo, index) => (
          <div key={index} className={styles.logoItem} title={logo.label}>
            <Icon name={logo.name} size={32} strokeWidth={1.5} color="currentColor" />
            <span className={styles.logoLabel}>{logo.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogosMarquee;
