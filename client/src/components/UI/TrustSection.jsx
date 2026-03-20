import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './TrustSection.module.css';

const certs = [
  {
    id: 'GST', full: 'Goods & Services Tax',
    desc: "Registered under India's unified indirect tax framework.",
    color: '#3b82f6', delay: 0.1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
        <rect x="9" y="3" width="6" height="4" rx="1"/>
        <path d="M9 12h6M9 16h4"/>
      </svg>
    ),
  },
  {
    id: 'IEC', full: 'Import Export Code',
    desc: 'Authorized by DGFT for cross-border trade in goods and services.',
    color: '#06b6d4', delay: 0.2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
  {
    id: 'MSME', full: 'Micro, Small & Medium Enterprises',
    desc: 'Recognized under the Ministry of MSME for enterprise excellence.',
    color: '#8b5cf6', delay: 0.3,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        <line x1="12" y1="12" x2="12" y2="16"/>
        <line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    ),
  },
  {
    id: 'FSSAI', full: 'Food Safety & Standards Authority',
    desc: 'Certified for safe manufacture, storage, and export of food products.',
    color: '#10b981', delay: 0.4,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
  },
  {
    id: 'APEDA', full: 'Agricultural & Processed Food Products Export',
    desc: 'Registered exporter under the Agricultural and Processed Food Products Export Development Authority.',
    color: '#f59e0b', delay: 0.5,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    id: 'RCMC', full: 'Registration Cum Membership Certificate',
    desc: 'Export promotion council member enabling preferential trade and duty benefits.',
    color: '#ef4444', delay: 0.6,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4"/>
        <path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
];

const CountUp = ({ target, suffix = '', duration = 1400, trigger }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
      setVal(Math.round(ease * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [trigger, target, duration]);
  return <>{val}{suffix}</>;
};

const CertCard = ({ cert, inView }) => (
  <motion.div
    className={styles.card}
    style={{ '--card-color': cert.color }}
    initial={{ opacity: 0, y: 36, scale: 0.93 }}
    animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
    transition={{ duration: 0.65, delay: cert.delay, ease: [0.22, 1, 0.36, 1] }}
  >
    <div className={styles.cardGlow} />
    <div className={styles.orbitalWrap}>
      <div className={`${styles.ring} ${styles.ring1}`} />
      <div className={`${styles.ring} ${styles.ring2}`} />
      <div className={`${styles.ring} ${styles.ring3}`} />
      <div className={styles.iconBadge} style={{ color: cert.color }}>
        {cert.icon}
      </div>
    </div>
    <div className={styles.cardBody}>
      <div className={styles.certLabel}>{cert.id}</div>
      <div className={styles.certFull}>{cert.full}</div>
      <div className={styles.certDesc}>{cert.desc}</div>
    </div>
    <div className={styles.verifiedTag}>
      <span className={styles.vDot} />
      Verified
    </div>
    <div className={styles.borderBeam} />
  </motion.div>
);

const TrustSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className={styles.section} ref={ref} aria-labelledby="trust-heading">
      <div className={styles.scanBeam} />
      <div className={styles.bgGrid} />
      <div className={styles.centreGlow} />

      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrowLine} />
            <span className={styles.eyebrowText}>Government Licensed &amp; Certified</span>
            <span className={styles.eyebrowLine} />
          </div>
          <h2 id="trust-heading" className={styles.title}>
            India's Compliant{' '}
            <span className={styles.titleAccent}>Export Partner</span>
          </h2>
          <p className={styles.sub}>
            Every trade operation is backed by official Indian government licensing.
            <br />Hover any certification to learn more.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {certs.map(c => (
            <CertCard key={c.id} cert={c} inView={inView} />
          ))}
        </div>

        <motion.div
          className={styles.bottomBar}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          {[
            { target: 6,   suffix: '',  label: 'Official Licenses',     dur: 1200 },
            { target: 100, suffix: '%', label: 'Regulatory Compliance', dur: 1500 },
            { target: 0,   suffix: '',  label: 'Compliance Violations', dur: 800  },
          ].map((stat, i) => (
            <React.Fragment key={stat.label}>
              {i > 0 && <div className={styles.barDivider} />}
              <div className={styles.barItem}>
                <span className={styles.barNum}>
                  <CountUp target={stat.target} suffix={stat.suffix} duration={stat.dur} trigger={inView} />
                </span>
                <span className={styles.barLabel}>{stat.label}</span>
              </div>
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSection;