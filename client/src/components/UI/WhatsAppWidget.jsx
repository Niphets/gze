import React from 'react';
import styles from './WhatsAppWidget.module.css';
import Icon from './Icon';

const WhatsAppWidget = () => {
  const whatsappUrl = "https://wa.me/919578507914?text=Hello%20Global%20Zone%20Exim%2C%20I%20am%20interested%20in%20a%20trade%20inquiry.%20Please%20share%20your%20product%20catalog%20and%20export%20procedure.";

  return (
    <a
      href={whatsappUrl}
      className={styles.widget}
      target="_blank"
      rel="noreferrer"
      title="Direct Chat with us"
      aria-label="Chat with us on WhatsApp"
    >
      <Icon name="message-circle" size={28} strokeWidth={2} color="#fff" />
      <span className={styles.ripple} />
    </a>
  );
};

export default WhatsAppWidget;
