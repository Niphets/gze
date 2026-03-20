import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../../hooks/useScrollReveal';
import styles from './About.module.css';

const steps = [
  { n:'01', t:'Requirement & Market Evaluation',     d:'Comprehensive assessment of buyer specifications, market conditions, and sourcing feasibility across global supply networks.' },
  { n:'02', t:'Strategic Supplier Allocation',        d:'Matching requirements to verified, certified supplier networks using our institutional qualification framework.' },
  { n:'03', t:'Product Specification & Quality',      d:'Detailed spec alignment, sample evaluation, and quality benchmarking against international export standards.' },
  { n:'04', t:'Commercial Agreement Structuring',     d:'Drafting comprehensive trade agreements with clearly defined terms, timelines, and performance obligations.' },
  { n:'05', t:'Zero-Error Documentation',             d:'Complete export documentation, customs clearance coordination, and full regulatory compliance verification.' },
  { n:'06', t:'International Freight Coordination',  d:'Optimized freight booking, container consolidation, port coordination, and real-time shipment tracking.' },
  { n:'07', t:'Destination Port Delivery & Support', d:'End-to-end support through destination port clearance, final delivery, and post-shipment relationship management.' },
];

const competencies = [
  'Diversified Multi-Industry Portfolio',
  'Structured Supplier Verification Network',
  'International Trade Documentation Mastery',
  'Compliance-Centric Quality Assurance Framework',
  'Strategic Freight & Port Operations Management',
  'Consolidated Container Optimization',
  'Private Label & OEM Development Support',
  'Scalable, Risk-Controlled Supply Chain Systems',
];

const priorities = [
  { icon: '🏛', title: 'Transparent Commercial Governance', desc: 'Every transaction is governed by documented agreements and institutional-grade oversight.' },
  { icon: '⏱', title: 'On-Time Global Shipment Commitments', desc: 'Performance-bound logistics execution with real-time tracking accountability.' },
  { icon: '🛡', title: 'Risk-Controlled Trade Execution', desc: 'Multi-layer risk mitigation embedded into every stage of the supply chain.' },
  { icon: '📈', title: 'Long-Term Strategic Value Creation', desc: 'Building durable institutional partnerships beyond transactional trade.' },
];

const StepItem = ({ n, t, d, index }) => {
  const ref = useScrollReveal({ threshold: 0.15 });
  return (
    <div ref={ref} className={`${styles.stepItem} reveal`} style={{ transitionDelay: `${index * 0.07}s` }}>
      <div className={styles.stepLeft}>
        <div className={styles.stepNum}>{n}</div>
        {index < steps.length - 1 && <div className={styles.stepLine} />}
      </div>
      <div className={styles.stepCard}>
        <h3 className={styles.stepTitle}>{t}</h3>
        <p className={styles.stepDesc}>{d}</p>
      </div>
    </div>
  );
};

const About = () => {
  const r1 = useScrollReveal();
  const r1b = useScrollReveal();
  const r2 = useScrollReveal();
  const r3 = useScrollReveal();
  const r4 = useScrollReveal();
  const r4b = useScrollReveal();
  const r5 = useScrollReveal();

  return (
    <main id="main-content">
      {/* ── PAGE HERO ── */}
      <section className="page-hero" aria-label="About page hero">
        <div className="container">
          <p className="page-hero__label">
            <Link to="/">Home</Link> / About Us
          </p>
          <h1 className="page-hero__h1">
            About<br />
            <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.55)' }}>Global Zone Exim</em>
          </h1>
          <p className="page-hero__sub">
            India's institutionally structured international trade corporation operating at the forefront of global commerce — headquartered in Coimbatore, serving the world.
          </p>
        </div>
      </section>

      {/* ── IDENTITY ── */}
      <section className="section" aria-labelledby="identity-heading">
        <div className="container">
          <div className={styles.identityGrid}>
            <div ref={r1} className="reveal reveal--left">
              <p className="eyebrow">Who We Are</p>
              <h2 id="identity-heading" className="section-title">A Strategic Export Conglomerate</h2>
              <p className="section-body" style={{ marginBottom: '16px' }}>
                Global Zone Exim is a high-growth, institutionally structured international trade corporation headquartered in India with a worldwide operational outlook. We function as a strategic export conglomerate and international procurement powerhouse.
              </p>
              <p className="section-body" style={{ marginBottom: '16px' }}>
                Engineered for scale, we integrate verified producer networks, certified manufacturing ecosystems, structured sourcing intelligence, compliance-driven documentation, and optimized logistics infrastructure into a unified global trade platform.
              </p>
              <p className="section-body">
                At Global Zone Exim, global trade is not a transaction — it is a structured, performance-driven corporate operation. We serve sovereign buyers, multinational distributors, institutional importers, and global enterprises.
              </p>
            </div>

            <div ref={r1b} className={`reveal reveal--right ${styles.identityCards}`}>
              {priorities.map(p => (
                <div key={p.title} className={styles.priorityCard}>
                  <div className={styles.priorityIcon}>{p.icon}</div>
                  <div>
                    <h3 className={styles.priorityTitle}>{p.title}</h3>
                    <p className={styles.priorityDesc}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className={`section ${styles.missionSection}`} aria-labelledby="mission-heading">
        <div className="container">
          <div ref={r2} className={`reveal ${styles.missionInner}`}>
            <div className={styles.missionLeft}>
              <p className="eyebrow" style={{ color: 'rgba(255,255,255,0.45)' }}>Our Mission</p>
              <h2 id="mission-heading" className={styles.missionTitle}>
                Redefining International Commerce
              </h2>
            </div>
            <div className={styles.missionRight}>
              <p className={styles.missionText}>
                To redefine international commerce by building a governance-led global trade platform that delivers scalable, compliant, and performance-driven export solutions across multiple industries.
              </p>
              <p className={styles.missionText}>
                Our mission is to create long-term institutional partnerships through disciplined execution, supply chain intelligence, financial integrity, and uncompromising quality standards — ensuring trust, transparency, and sustainable global growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7-STEP FRAMEWORK (Interactive Scroll Timeline) ── */}
      <section className="section section--light" aria-labelledby="framework-heading">
        <div className="container">
          <div ref={r3} className="reveal" style={{ marginBottom: '72px' }}>
            <p className="eyebrow">Export Execution Framework</p>
            <h2 id="framework-heading" className="section-title">
              7-Step Precision<br />Trade Model
            </h2>
            <p className="section-body">
              Our disciplined operational model ensures precision, compliance, and performance accountability at every stage of the supply chain governance process.
            </p>
          </div>

          <div className={styles.timeline}>
            {steps.map((s, i) => (
              <StepItem key={s.n} n={s.n} t={s.t} d={s.d} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CORE COMPETENCIES ── */}
      <section className="section" aria-labelledby="comp-heading">
        <div className="container">
          <div ref={r4} className="reveal" style={{ marginBottom: '56px' }}>
            <p className="eyebrow">Core Competencies</p>
            <h2 id="comp-heading" className="section-title">Our Leadership Edge</h2>
            <p className="section-body">
              At Global Zone Exim, we don't just move products — we architect global trade solutions through supplier validation, regulatory compliance, and cost-optimized logistics.
            </p>
          </div>
          <div ref={r4b} className={`reveal ${styles.compGrid}`}>
            {competencies.map((c, i) => (
              <div key={c} className={styles.compItem} style={{ animationDelay: `${i * 0.05}s` }}>
                <div className={styles.compCheck}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUSTAINABILITY ── */}
      <section className={`section section--light ${styles.sustainSection}`} aria-labelledby="sustain-heading">
        <div className="container">
          <div ref={r5} className={`reveal ${styles.sustainInner}`}>
            <div>
              <p className="eyebrow">Sustainability & Responsibility</p>
              <h2 id="sustain-heading" className="section-title">Responsible Trade</h2>
              <p className="section-body">
                We are committed to ethical sourcing, regulatory compliance, and long-term sustainable growth across global supply chains. Our philosophy centers on integrity, structured execution, and responsible international expansion.
              </p>
              <Link to="/contact" className="cta-primary" style={{ marginTop: '28px', display: 'inline-flex' }}>
                Partner With Us
              </Link>
            </div>
            <div className={styles.sustainStats}>
              {[
                { val: '100%', lbl: 'Compliance Rate' },
                { val: 'Zero', lbl: 'Documentation Errors' },
                { val: 'Ethical', lbl: 'Sourcing Philosophy' },
              ].map(s => (
                <div key={s.lbl} className={styles.sustainStat}>
                  <div className={styles.sustainStatVal}>{s.val}</div>
                  <div className={styles.sustainStatLbl}>{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
