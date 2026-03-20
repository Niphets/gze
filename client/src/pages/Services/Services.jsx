import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView, useSpring } from 'framer-motion';
import styles from './Services.module.css';

/* ─────────────────────────────── DATA ────────────────────────────────── */
const divisions = [
  {
    icon: '🌾', code: '01', accent: '#16a34a',
    title: 'Agro & Food Commodities',
    lead: 'Premium agricultural produce and food-grade products sourced from verified networks, processed in compliance with international export standards.',
    corridors: 'Middle East · SE Asia · Africa',
    items: ['Fresh Fruits & Vegetables','Spices & Condiments','Grains, Rice & Pulses','Processed Food Products','Organic & Natural Produce','Dairy & Poultry Products','Edible Oils & Seeds','Nuts & Dry Fruits'],
    certs: ['FSSAI','APEDA','Organic Cert'],
  },
  {
    icon: '⚙️', code: '02', accent: '#d97706',
    title: 'Industrial & Infrastructure Supplies',
    lead: 'Strategic sourcing of raw materials, engineered components, construction materials, and industrial-grade supplies aligned with international technical specifications.',
    corridors: 'Europe · Middle East · SE Asia',
    items: ['Steel & Metal Products','Construction Materials','Engineering Components','Industrial Chemicals','Safety & PPE Equipment','Electrical Components','Machinery & Tools','Packaging Materials'],
    certs: ['BIS','ISO 9001','ISI Mark'],
  },
  {
    icon: '🛍', code: '03', accent: '#7c3aed',
    title: 'Consumer & Retail Merchandise',
    lead: 'FMCG, textiles, lifestyle products, and private-label sourcing solutions tailored for distributors, retail chains, and multinational buyers.',
    corridors: 'Europe · Africa · SE Asia',
    items: ['FMCG Products','Textiles & Apparel','Home & Kitchen Goods','Personal Care Products','Lifestyle & Wellness','Baby & Child Products','Stationery & Office','Private Label Goods'],
    certs: ['BIS','CE Mark','FDA'],
  },
  {
    icon: '🤝', code: '04', accent: '#0D6EFD',
    title: 'Custom Procurement & Contract Sourcing',
    lead: 'Tailored sourcing frameworks designed to fulfill buyer-specific requirements, bulk supply programs, OEM contracts, and strategic long-term trade partnerships.',
    corridors: 'All Corridors · Global',
    items: ['OEM Manufacturing Sourcing','White-Label Product Development','Bulk Supply Programs','Long-Term Supply Contracts','Multi-Category Procurement','Buyer-Spec Product Sourcing','Warehouse-Ready Supply','Retail-Ready Packaging'],
    certs: ['Custom Spec','Quality Assured'],
  },
];

const executionSteps = [
  { num: '01', title: 'Requirement Analysis',  desc: 'Deep-dive into buyer specifications, volumes, destination markets, and compliance needs.',     icon: '📋' },
  { num: '02', title: 'Supplier Sourcing',      desc: 'Identify and qualify verified suppliers from our pre-screened network across India.',           icon: '🔍' },
  { num: '03', title: 'Quality Inspection',     desc: 'Third-party lab testing, pre-shipment inspection and sample approval before dispatch.',         icon: '🧪' },
  { num: '04', title: 'Trade Documentation',    desc: 'Commercial invoice, packing list, certificate of origin, BoL and all customs paperwork.',       icon: '📄' },
  { num: '05', title: 'Logistics & Freight',    desc: 'End-to-end freight management: booking, container stuffing, port handling, and tracking.',      icon: '🚢' },
  { num: '06', title: 'Customs Clearance',      desc: 'Full import-side support documentation and destination-country compliance coordination.',       icon: '🛃' },
  { num: '07', title: 'Delivery & Settlement',  desc: 'Confirmed delivery, post-shipment documentation and commercial settlement closure.',             icon: '✅' },
];

const industries = [
  {
    title: 'Retail Chains & Distributors',
    desc: 'Private-label sourcing, FMCG bulk supply and retail-ready packaging for chains across Middle East & Africa.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 01-8 0"/>
      </svg>
    ),
    accent: '#3b82f6',
  },
  {
    title: 'Industrial Buyers & EPC Firms',
    desc: 'High-volume procurement of raw materials, engineered goods and construction supplies for infrastructure projects.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
        <line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    ),
    accent: '#f59e0b',
  },
  {
    title: 'Government & Institutional Procurement',
    desc: 'Compliant supply chain solutions for government tenders, institutional kitchens and public-sector procurement.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 22V12l9-9 9 9v10"/><path d="M9 22V12h6v10"/>
      </svg>
    ),
    accent: '#10b981',
  },
  {
    title: 'Hospitality & F&B Operators',
    desc: 'Consistent quality agro produce, spices and specialty food imports for hotel chains and food & beverage groups.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
        <line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
      </svg>
    ),
    accent: '#8b5cf6',
  },
  {
    title: 'Logistics & Freight Forwarders',
    desc: 'Strategic sourcing partnerships for 3PLs needing reliable origin-side cargo readiness and documentation.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    accent: '#ef4444',
  },
  {
    title: 'E-Commerce & D2C Brands',
    desc: 'White-label and OEM product sourcing with retail-ready packaging for online brands scaling internationally.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.57l1.65-8.42H6"/>
      </svg>
    ),
    accent: '#06b6d4',
  },
];

const qualityPillars = [
  { icon: '🔍', title: 'Advanced Supplier Validation', desc: 'Rigorous background verification and certification checks across our supplier network before onboarding.' },
  { icon: '🧪', title: 'Pre-Shipment Inspection',      desc: 'Third-party product testing and inspection coordination before every export shipment leaves origin.' },
  { icon: '📦', title: 'Export-Grade Packaging',       desc: 'Compliant packaging and global handling standards maintained for all product categories and destinations.' },
  { icon: '📋', title: 'Zero-Error Documentation',     desc: 'Complete customs documentation and regulatory alignment for seamless port clearance worldwide.' },
  { icon: '⚖️', title: 'Contract-Governed Execution',  desc: 'All trade operations bound by comprehensive commercial agreements with performance obligations.' },
  { icon: '🌐', title: 'Global Standards Compliance',  desc: 'Products sourced and prepared to meet destination market regulatory standards across all corridors.' },
];

const licenses = ['GST', 'IEC', 'MSME', 'FSSAI', 'APEDA', 'RCMC'];

/* ─────────────────────────────── VARIANTS ─────────────────────────────── */
const sectionVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.05 } }
};

const pillVariants = {
  hidden:  { opacity: 0, scale: 0.7 },
  visible: (i) => ({
    opacity: 1, scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 18, delay: i * 0.1 }
  })
};

const qualityCardVariants = {
  hidden:  { opacity: 0, scale: 0.9, y: 20 },
  visible: (i) => ({
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }
  })
};

/* ─────────────────────────────── COMPONENTS ───────────────────────────── */

const HeroText = ({ lines }) => (
  <div className={styles.heroSplit}>
    {lines.map((line, i) => (
      <div key={i} className={styles.heroLineWrap}>
        <motion.div
          className={styles.heroLine}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.12 }}
        >
          {line}
        </motion.div>
      </div>
    ))}
  </div>
);

/* ── Execution Framework step ── */
const ExecutionStep = ({ step, index, total, inView }) => {
  const isLast = index === total - 1;
  return (
    <div className={styles.execStep}>
      {/* Connector line between steps */}
      {!isLast && (
        <div className={styles.execConnectorWrap}>
          <div className={styles.execConnectorBg} />
          <motion.div
            className={styles.execConnectorFill}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      )}

      {/* Node */}
      <motion.div
        className={styles.execNode}
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.45, delay: 0.2 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className={styles.execNodeInner}
          animate={inView ? { boxShadow: ['0 0 0 0 rgba(13,110,253,0)', '0 0 0 8px rgba(13,110,253,0)'] } : {}}
          transition={{ duration: 1.2, delay: 0.5 + index * 0.18, repeat: Infinity }}
        >
          <span className={styles.execIcon}>{step.icon}</span>
        </motion.div>
        <div className={styles.execNum}>{step.num}</div>
      </motion.div>

      {/* Label */}
      <motion.div
        className={styles.execLabel}
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.35 + index * 0.18 }}
      >
        <div className={styles.execTitle}>{step.title}</div>
        <div className={styles.execDesc}>{step.desc}</div>
      </motion.div>
    </div>
  );
};

/* ── Industry card ── */
const IndustryCard = ({ item, index }) => (
  <motion.div
    className={styles.industryCard}
    style={{ '--ind-accent': item.accent }}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -6 }}
  >
    <div className={styles.industryGlow} />
    <div className={styles.industryIconWrap}>
      {item.icon}
    </div>
    <h3 className={styles.industryTitle}>{item.title}</h3>
    <p className={styles.industryDesc}>{item.desc}</p>
    <div className={styles.industryTag}>
      <span className={styles.industryTagDot} />
      Active Corridor
    </div>
  </motion.div>
);

/* ── Quality pillar card ── */
const QualityPillar = ({ icon, title, desc, index }) => (
  <motion.div
    className={styles.qualityCard}
    variants={qualityCardVariants}
    custom={index}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    whileHover={{ y: -6, transition: { duration: 0.2 } }}
  >
    <div className={styles.qualityIcon}>{icon}</div>
    <h3 className={styles.qualityTitle}>{title}</h3>
    <p className={styles.qualityDesc}>{desc}</p>
  </motion.div>
);

/* ── Division section ── */
const DivisionSection = ({ div }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={styles.divSection}
      style={{ '--div-accent': div.accent }}
      variants={sectionVariants}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <motion.div
        className={styles.divAccentLine}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />

      <div className={styles.divHeader}>
        <div className={styles.divCode}>{div.code}</div>

        <motion.div
          className={styles.divIconWrap}
          whileHover={{ rotate: 10, scale: 1.15, transition: { duration: 0.25 } }}
        >
          {div.icon}
        </motion.div>

        <div>
          <h2 className={styles.divTitle}>{div.title}</h2>
          <p className={styles.divLead}>{div.lead}</p>
          {/* Market focus sub-label */}
          <div className={styles.divCorridors}>
            <span className={styles.divCorridorsIcon}>🌐</span>
            <span className={styles.divCorridorsLabel}>Primary Corridors:</span>
            <span className={styles.divCorridorsValue}>{div.corridors}</span>
          </div>
        </div>

        <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
          <Link to="/contact" className={styles.divCta}>Request Quote →</Link>
        </motion.div>
      </div>

      <div className={styles.divBody}>
        {/* Staggered fade-in items on hover */}
        <div className={styles.divItems}>
          {div.items.map((item, i) => (
            <motion.div
              key={item}
              className={styles.divItem}
              initial={{ opacity: 0.45, x: -6 }}
              animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0.45, x: -6 }}
              transition={{ duration: 0.3, delay: hovered ? i * 0.04 : 0 }}
            >
              <span className={styles.divItemDot} />
              {item}
            </motion.div>
          ))}
        </div>

        <div className={styles.divCerts}>
          <div className={styles.divCertsLabel}>Compliance Standards</div>
          {div.certs.map((c, i) => (
            <motion.span
              key={c}
              className={styles.divCertPill}
              custom={i}
              variants={pillVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {c}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/* ── Compliance sidebar badge ── */
const ComplianceSidebar = () => {
  const [visible, setVisible] = useState(true);
  return visible ? (
    <motion.div
      className={styles.complianceSidebar}
      initial={{ x: 120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <button className={styles.sidebarClose} onClick={() => setVisible(false)} aria-label="Close">×</button>
      <div className={styles.sidebarStar}>★</div>
      <div className={styles.sidebarHeading}>Government Licensed Excellence</div>
      <div className={styles.sidebarSub}>Official Indian certifications</div>
      <div className={styles.sidebarPills}>
        {licenses.map((l, i) => (
          <motion.span
            key={l}
            className={styles.sidebarPill}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4 + i * 0.07, type: 'spring', stiffness: 300, damping: 20 }}
          >
            {l}
          </motion.span>
        ))}
      </div>
      <div className={styles.sidebarLiveDot}>
        <span className={styles.sidebarDot} />
        All Licenses Active
      </div>
    </motion.div>
  ) : null;
};

/* ─────────────────────────────── PAGE ─────────────────────────────────── */
const Services = () => {
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 500], [0, 150]);

  const execRef    = useRef(null);
  const execInView = useInView(execRef, { once: true, amount: 0.3 });

  return (
    <main id="main-content">

      {/* ── PAGE HERO ── */}
      <section className={styles.servicesHero} aria-label="Services page hero">
        <div className={styles.grainOverlay} />
        <div className={styles.heroGrid} />

        <motion.div className={styles.heroBg} style={{ y: heroBgY }}>
          <img
            src="/Assets/images/uhd_global_map.png"
            alt="Global Trade Digital Map"
            className={styles.heroBgImg}
          />
          <div className={styles.heroOverlay} />
        </motion.div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.p
            className="page-hero__label"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/">Home</Link> / Services
          </motion.p>

          <HeroText lines={[
            'Trade Divisions &',
            <em key="em" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.5)' }}>Global Sourcing</em>
          ]} />

          <motion.p
            className="page-hero__sub"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            Four specialized export divisions covering every dimension of international trade —
            from agro commodities to custom industrial procurement and supply chain governance.
          </motion.p>
        </div>
      </section>

      {/* ── COMPLIANCE SIDEBAR ── */}
      <ComplianceSidebar />

      {/* ── TRADE EXECUTION FRAMEWORK ── */}
      <section className={styles.execSection} ref={execRef} aria-labelledby="exec-heading">
        <div className="container">
          <motion.div
            className={styles.execHeader}
            initial={{ opacity: 0, y: 24 }}
            animate={execInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">7-Step Precision Model</p>
            <h2 id="exec-heading" className="section-title" style={{ textWrap: 'balance' }}>
              Trade Execution Framework
            </h2>
            <p className="section-body">
              Every trade operation follows our structured 7-step model — eliminating risk at every
              stage from requirement intake to final delivery and settlement.
            </p>
          </motion.div>

          {/* Connected path flow */}
          <div className={styles.execFlow}>
            {executionSteps.map((step, i) => (
              <ExecutionStep
                key={step.num}
                step={step}
                index={i}
                total={executionSteps.length}
                inView={execInView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES WE SERVE ── */}
      <section className="section section--light" aria-labelledby="industries-heading">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '56px' }}
          >
            <p className="eyebrow">Target Audience</p>
            <h2 id="industries-heading" className="section-title" style={{ textWrap: 'balance' }}>
              Industries We Serve
            </h2>
            <p className="section-body">
              Our trade infrastructure is designed to serve institutions across diverse verticals —
              each with tailored sourcing, compliance and logistics solutions.
            </p>
          </motion.div>

          <div className={styles.industriesGrid}>
            {industries.map((item, i) => (
              <IndustryCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── DIVISION SECTIONS ── */}
      <section className="section" aria-label="Service divisions">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '72px' }}
          >
            <p className="eyebrow">Strategic Business Divisions</p>
            <h2 className="section-title" style={{ textWrap: 'balance' }}>Multi-Sector Trade Portfolio</h2>
            <p className="section-body">
              Every division operates under the same institutional-grade governance framework —
              verified suppliers, compliance-driven documentation, and performance accountability.
            </p>
          </motion.div>

          <motion.div
            className={styles.divisionsList}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={listVariants}
          >
            {divisions.map((div) => (
              <DivisionSection key={div.code} div={div} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── QUALITY ARCHITECTURE ── */}
      <section className="section section--light" aria-labelledby="quality-heading">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '56px' }}
          >
            <p className="eyebrow" style={{ justifyContent: 'center' }}>Quality & Compliance Architecture</p>
            <h2 id="quality-heading" className="section-title" style={{ textAlign: 'center', textWrap: 'balance' }}>
              Built on Integrity &<br />Operational Excellence
            </h2>
            <p className="section-body" style={{ margin: '0 auto', textAlign: 'center' }}>
              Every shipment reflects our commitment to global trade governance, risk mitigation,
              and long-term partnership credibility.
            </p>
          </motion.div>

          <div className={styles.qualityGrid}>
            {qualityPillars.map((p, i) => (
              <QualityPillar key={p.title} index={i} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.servicesCta}>
        <div className="container">
          <motion.div
            className={styles.servicesCtaInner}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div>
              <h2 className={styles.servicesCtaTitle} style={{ textWrap: 'balance' }}>
                Start a Trade Inquiry Today
              </h2>
              <p className={styles.servicesCtaSub}>
                Our trade specialists respond within 24 hours with a structured proposal
                tailored to your requirements.
              </p>
            </div>
            <div className={styles.servicesCtaActions}>
              <Link to="/contact" className="cta-primary">Get Trade Quote</Link>
              <Link to="/products" className="cta-ghost">Browse Products →</Link>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Services;