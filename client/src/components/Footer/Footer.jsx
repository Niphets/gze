import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Facebook, Instagram } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => (
  <footer className={styles.footer} role="contentinfo">
    <div className={`container ${styles.top}`}>
      <div className={styles.brand}>
        <div className={styles.logoRow}>
          <div className={styles.logoMark}><span>GZ</span></div>
          <div>
            <div className={styles.brandName}>Global Zone Exim</div>
            <div className={styles.brandTagline}>Connecting Global Markets. Creating Global Value.</div>
          </div>
        </div>
        <p className={styles.brandDesc}>
          India's institutional-grade international trade corporation. Multi-sector supply solutions with full compliance and governance.
        </p>
        
        <div className={styles.socialRow}>
          <a href="https://www.linkedin.com/in/global-zone-exim-55a23a393" target="_blank" rel="noreferrer" className={`${styles.socialIcon} ${styles.linkedin}`} title="LinkedIn"><Linkedin size={18} /></a>
          <a href="mailto:globalzoneexim@gmail.com" className={`${styles.socialIcon} ${styles.mail}`} title="Email"><Mail size={18} /></a>
          <a href="#" className={`${styles.socialIcon} ${styles.facebook}`} title="Facebook"><Facebook size={18} /></a>
          <a href="#" className={`${styles.socialIcon} ${styles.instagram}`} title="Instagram"><Instagram size={18} /></a>
        </div>

        <div className={styles.licenses}>
          {['GST','IEC','MSME','FSSAI','APEDA','RCMC'].map(b=>(
            <span key={b} className={styles.licensePill}>{b}</span>
          ))}
        </div>
      </div>

      <div className={styles.linkCols}>
        <div className={styles.col}>
          <h3 className={styles.colHead}>Company</h3>
          {[['/', 'Home'],['/about','About Us'],['/services','Services'],['/products','Products'],['/contact','Contact']].map(([to,label])=>(
            <Link key={to} to={to} className={styles.colLink}>{label}</Link>
          ))}
        </div>
        <div className={styles.col}>
          <h3 className={styles.colHead}>Trade Divisions</h3>
          {['Agro & Food','Industrial & Infrastructure','Consumer & Retail','Custom Procurement'].map(s=>(
            <Link key={s} to="/services" className={styles.colLink}>{s}</Link>
          ))}
        </div>
        <div className={styles.col}>
          <h3 className={styles.colHead}>Trade Corridors</h3>
          {['Middle East','Southeast Asia','Africa','Europe'].map(r=>(
            <span key={r} className={styles.colText}>{r}</span>
          ))}
        </div>
        <div className={styles.col}>
          <h3 className={styles.colHead}>Contact</h3>
          <a href="mailto:globalzoneexim@gmail.com" className={styles.colLink}>globalzoneexim@gmail.com</a>
          <a href="tel:+919578507914" className={styles.colLink}>+91 9578507914</a>
          <span className={styles.colText}>35/9 Betaspace, Desbandhu St,<br/>Ram Nagar, Coimbatore 641009<br/>Tamil Nadu, India</span>
        </div>
      </div>
    </div>

    <div className={`container ${styles.bottom}`}>
      <p>© {new Date().getFullYear()} Global Zone Exim. All rights reserved. Headquartered in India.</p>
      <p className={styles.bottomRight}>Indian Export Partner · Global Sourcing · Supply Chain Governance</p>
    </div>
  </footer>
);

export default Footer;
