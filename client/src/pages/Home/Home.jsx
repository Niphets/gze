import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Icon from '../../components/UI/Icon';
import LogosMarquee from '../../components/UI/LogosMarquee';
import TrustSection from '../../components/UI/TrustSection';
import DivisionGrid from '../../components/UI/DivisionGrid';
import TradeMap from '../../components/UI/TradeMap/TradeMap';
import StatsCounter from '../../components/UI/StatsCounter/StatsCounter';
import Magnetic from '../../components/UI/Magnetic';
import styles from './Home.module.css';

/* ── Sub-components ── */
const CountUp = ({ end, duration = 2, suffix = "" }) => {
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration]);
  return <span className={styles.terminalNum}>{count}{suffix}</span>;
};

const missionStats = [
  { value: '12+',  label: 'Years Experience',    icon: '📅', delay: 0.3 },
  { value: '40+',  label: 'Countries Reached',   icon: '🌍', delay: 0.5 },
  { value: '500+', label: 'Trade Deals Closed',  icon: '🤝', delay: 0.7 },
];

const checkItems = [
  'Direct-from-Source Procurement',
  'End-to-End Asset Governance',
  'Multi-Corridor Logistics Management',
];

/* ── Home Page ── */
const Home = () => {
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 500], [0, -50]);

  /* Mission section parallax + inView */
  const missionRef    = useRef(null);
  const missionInView = useInView(missionRef, { once: true, amount: 0.25 });
  const { scrollYProgress: missionScroll } = useScroll({
    target: missionRef,
    offset: ['start end', 'end start'],
  });
  const imgParallax = useTransform(missionScroll, [0, 1], [-40, 40]);

  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.7, ease: 'easeOut', staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <main id="main-content">

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.grainOverlay} />
        <motion.div className={styles.heroBg} style={{ y: heroBgY }}>
          <motion.img
            src="/Assets/images/Global_Exim.jpg"
            alt="Global Trade Digital Map"
            className={styles.heroBgImg}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
            style={{ opacity: 0.9 }}
          />
          <div className={styles.heroOverlay} />
        </motion.div>
        <div className={styles.heroGrid} style={{ pointerEvents: 'none' }} />

        <div className={`container ${styles.heroContent}`}>
          <motion.div className={styles.heroLeft} initial="hidden" animate="visible" variants={revealVariants}>
          
            <motion.h1 className={styles.heroH1} variants={itemVariants}>
              Global Procurement <br /><span>Institutional Excellence.</span>
            </motion.h1>
            <motion.p className={styles.heroSub} variants={itemVariants}>
              A multi-sector trade corporation providing end-to-end supply chain governance,
              global sourcing, and cross-border logistics for the world's most demanding markets.
            </motion.p>
            <motion.div className={styles.heroActions} variants={itemVariants}>
              <Magnetic>
                <Link to="/contact" className="cta-primary">
                  Start Trade Discussion <Icon name="arrow-right" size={16} />
                </Link>
              </Magnetic>
              <Link to="/products" className="cta-ghost">View Catalog</Link>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.heroRight}
            initial="hidden"
            animate="visible"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.5 } } }}
          >
            <div className={styles.terminalContainer}>
              <div className={styles.terminalLine}><div className={styles.dataStream} /></div>
              {[
                { icon: 'globe',        n: 4,   l: 'Global Corridors Established',  s: true },
                { icon: 'shield-check', n: 6,   l: 'Government Compliance Licenses' },
                { icon: 'activity',     n: 7,   l: 'Execution Steps Optimized' },
                { icon: 'truck',        n: 100, l: 'Direct Producer Networks', suf: '+' },
              ].map(stat => (
                <motion.div
                  key={stat.l}
                  className={styles.terminalRow}
                  variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                >
                  <div className={styles.terminalIcon}>
                    <Icon name={stat.icon} size={20} color="var(--c-primary)" />
                  </div>
                  <div className={styles.terminalBody}>
                    <CountUp end={stat.n} suffix={stat.suf} />
                    <span className={styles.terminalLabel}>{stat.l}</span>
                    {stat.s && <div className={styles.terminalStatus}><span className={styles.liveDot} />LIVE_SYNC</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <LogosMarquee />
      <TrustSection />

      {/* ── OUR MISSION ── */}
      <section className={styles.whoSection} ref={missionRef}>
        <div className={styles.missionWatermark} aria-hidden="true">MISSION</div>

        <div className="container">
          <div className={styles.whoGrid}>

            {/* LEFT — text */}
            <div className={styles.whoLeft}>

              {/* Eyebrow with pulse dot */}
              <motion.div
                className={styles.missionEyebrowRow}
                initial={{ opacity: 0, y: 12 }}
                animate={missionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
              >
                <span className={styles.missionEyebrowDot} />
                <em className={styles.missionEyebrow}>OUR MISSION</em>
              </motion.div>

              {/* Headline — line-by-line clip reveal */}
              <div className={styles.missionHeadlineWrap}>
                {['Bridging Borders', 'with Operational', 'Integrity'].map((line, li) => (
                  <div key={li} className={styles.missionLineClip}>
                    <motion.span
                      className={styles.missionHeadlineLine}
                      initial={{ y: '110%', opacity: 0 }}
                      animate={missionInView ? { y: '0%', opacity: 1 } : {}}
                      transition={{ duration: 0.7, delay: 0.1 + li * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {line}
                    </motion.span>
                  </div>
                ))}
              </div>

              {/* Animated accent rule */}
              <motion.div
                className={styles.missionRule}
                initial={{ scaleX: 0 }}
                animate={missionInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Body copy */}
              <motion.p
                className={styles.whoDesc}
                initial={{ opacity: 0, y: 16 }}
                animate={missionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.45 }}
              >
                Global Zone Exim was founded on institutional trust. We govern every step of
                the value chain — from farm verification to global customs management, ensuring
                your trade footprint expands with precision and resilience.
              </motion.p>

              {/* Checklist with draw-on SVG checkmarks */}
              <ul className={styles.whoList}>
                {checkItems.map((text, idx) => (
                  <motion.li
                    key={text}
                    className={styles.missionItem}
                    initial={{ opacity: 0, x: -20 }}
                    animate={missionInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.55, delay: 0.6 + idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className={styles.checkIconWrap}>
                      <svg viewBox="0 0 24 24" className={styles.checkSvg}>
                        <motion.circle
                          cx="12" cy="12" r="10"
                          fill="none" stroke="var(--c-primary)" strokeWidth="1.5"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={missionInView ? { pathLength: 1, opacity: 1 } : {}}
                          transition={{ duration: 0.5, delay: 0.65 + idx * 0.14 }}
                        />
                        <motion.path
                          d="M8 12l3 3 5-5"
                          fill="none" stroke="var(--c-primary)" strokeWidth="2.2"
                          strokeLinecap="round" strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={missionInView ? { pathLength: 1 } : {}}
                          transition={{ duration: 0.4, delay: 0.85 + idx * 0.14 }}
                        />
                      </svg>
                    </div>
                    <span>{text}</span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={missionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.05 }}
              >
                <Link to="/about" className={styles.missionCta}>
                  <span>Discover Our Story</span>
                  <svg viewBox="0 0 20 20" fill="none" className={styles.missionCtaArrow}>
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8"
                      strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </motion.div>
            </div>

            {/* RIGHT — image */}
            <div className={styles.whoRight}>
              <div className={styles.whoImageCard}>

                {/* Parallax image */}
                <div className={styles.whoImageClip}>
                  <motion.img
                    src="/assets/images/GlobalExport.png"
                    alt="Global Trade Mission"
                    className={styles.missionImg}
                    style={{ y: imgParallax }}
                  />
                  <div className={styles.whoImageOverlay} />
                </div>

                {/* Floating stat badges */}
                <div className={styles.missionBadgesWrap}>
                  {missionStats.map(s => (
                    <motion.div
                      key={s.label}
                      className={styles.missionStatBadge}
                      initial={{ opacity: 0, scale: 0.7, y: 16 }}
                      animate={missionInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                      transition={{ duration: 0.55, delay: s.delay, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ scale: 1.06, y: -4 }}
                    >
                      <span className={styles.missionStatIcon}>{s.icon}</span>
                      <span className={styles.missionStatValue}>{s.value}</span>
                      <span className={styles.missionStatLabel}>{s.label}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Verified corner tag */}
                <motion.div
                  className={styles.missionCornerTag}
                  initial={{ opacity: 0, y: 12 }}
                  animate={missionInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.9 }}
                >
                  <span className={styles.missionCornerDot} />
                  Verified Export Partner
                </motion.div>

                {/* Decorative rings */}
                <div className={styles.missionRing1} />
                <div className={styles.missionRing2} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── INSTITUTIONAL EDGE ── */}
      <section className={styles.edgeSection}>
        <div className="container">
          <motion.div
            className={styles.edgeHeader}
            initial="hidden" whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
          >
            <p className="eyebrow">Why Global Zone Exim?</p>
            <h2 className="section-title">The Institutional Edge</h2>
            <motion.div
              className={styles.edgeDivider}
              initial={{ width: 0 }}
              whileInView={{ width: '120px' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.div>

          <div className={styles.edgeGrid}>
            {[
              { title: 'Institutional Integrity', icon: 'shield-check', desc: 'Operate with zero friction. We hold 6+ Government licenses which ensures 100% regulatory compliance for every shipment.' },
              { title: 'Strategic Sourcing',       icon: 'link',         desc: 'Direct-from-source procurement via our verified producer networks across 4 major global corridors.' },
              { title: 'Execution Excellence',     icon: 'zap',          desc: 'Our 7-step precision model eliminates operational error, guaranteeing quality from farm gate to destination port.' },
            ].map((card, idx) => (
              <motion.div
                key={card.title}
                className={styles.edgeCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -5 }}
              >
                <div className={styles.edgeCardIcon}>
                  <Icon name={card.icon} size={32} color="var(--c-primary)" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className={styles.edgeAction}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <Link to="/about" className="cta-outline">Read More About Our Edge</Link>
          </motion.div>
        </div>
      </section>

      <StatsCounter />

      <section className="section section--light">
        <div className="container">
          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
            style={{ marginBottom: '56px' }}
          >
            <p className="eyebrow">Strategic Business Divisions</p>
            <h2 className="section-title">Multi-Sector Trade Portfolio</h2>
          </motion.div>
          <DivisionGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '64px', alignItems: 'center' }}>
            <motion.div
              initial="hidden" whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={revealVariants}
            >
              <p className="eyebrow">Global Trade Corridors</p>
              <h2 className="section-title">Structured Export Operations</h2>
              <p className="section-body">Active corridors across high-growth international markets.</p>
              <Link to="/contact" className="cta-outline" style={{ marginTop: '28px', display: 'inline-flex' }}>
                Explore Corridors
              </Link>
            </motion.div>
            <TradeMap />
          </div>
        </div>
      </section>

      <motion.section
        className={styles.ctaBanner}
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={revealVariants}
      >
        <div className="container">
          <div className={styles.ctaBannerContent}>
            <motion.div className={styles.ctaBannerText} variants={itemVariants}>
              <h2>Ready to expand your global trade footprint?</h2>
              <p>Consult with our trade specialists today.</p>
            </motion.div>
            <div className={styles.ctaBannerActions}>
              <motion.div variants={itemVariants}>
                <Magnetic>
                  <Link to="/contact" className="cta-primary" style={{ background: 'white', color: 'var(--c-ink)' }}>
                    Submit Trade Inquiry
                  </Link>
                </Magnetic>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

    </main>
  );
};

export default Home;