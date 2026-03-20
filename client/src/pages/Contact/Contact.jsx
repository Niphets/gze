import React from 'react';
import { Link } from 'react-router-dom';
import MultiStepForm from '../../components/UI/MultiStepForm/MultiStepForm';
import useScrollReveal from '../../hooks/useScrollReveal';
import styles from './Contact.module.css';

const InfoBlock = ({ icon, label, children }) => (
  <div className={styles.infoBlock}>
    <div className={styles.infoIcon}>{icon}</div>
    <div>
      <div className={styles.infoLabel}>{label}</div>
      <div className={styles.infoValue}>{children}</div>
    </div>
  </div>
);

const Contact = () => {
  const r1 = useScrollReveal();
  const r2 = useScrollReveal();

  return (
    <main id="main-content">
      {/* ── PAGE HERO ── */}
      <section className="page-hero" aria-label="Contact page hero">
        <div className="container">
          <p className="page-hero__label"><Link to="/">Home</Link> / Contact</p>
          <h1 className="page-hero__h1">
            Let's Build a<br />
            <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.5)' }}>
              Strategic Partnership
            </em>
          </h1>
          <p className="page-hero__sub">
            Initiate a structured trade discussion with our specialists. We respond to all
            serious inquiries within 24 business hours with a tailored proposal.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTACT SECTION ── */}
      <section className="section" aria-label="Contact form and info">
        <div className="container">
          <div className={styles.contactGrid}>

            {/* ── LEFT: Info Panel ── */}
            <div ref={r1} className={`reveal reveal--left ${styles.infoPanel}`}>
              <div>
                <p className="eyebrow">Get In Touch</p>
                <h2 className={styles.infoTitle}>Trade Inquiry Contact</h2>
                <p className={styles.infoCopy}>
                  We welcome serious trade inquiries from international buyers, distributors,
                  procurement firms, and industrial clients seeking a reliable Indian export partner.
                </p>
              </div>

              <div className={styles.infoBlocks}>
                <InfoBlock icon="📧" label="Email">
                  <a href="mailto:globalzoneexim@gmail.com">globalzoneexim@gmail.com</a>
                </InfoBlock>
                <InfoBlock icon="📞" label="Phone / WhatsApp">
                  <a href="tel:+919578507914">+91 9578507914</a>
                </InfoBlock>
                <InfoBlock icon="🏢" label="Office Address">
                  35/9 Betaspace, Desbandhu Street,<br />
                  Ram Nagar, Coimbatore – 641009<br />
                  Tamil Nadu, India
                </InfoBlock>
                <InfoBlock icon="🕐" label="Business Hours">
                  Monday – Saturday: 9:00 AM – 6:30 PM IST
                </InfoBlock>
              </div>

              {/* Trade corridors */}
              <div className={styles.corridors}>
                <div className={styles.corridorsLabel}>Active Trade Corridors</div>
                <div className={styles.corridorTags}>
                  {['🇦🇪 Middle East', '🌏 SE Asia', '🌍 Africa', '🇪🇺 Europe'].map(c => (
                    <span key={c} className={styles.corridorTag}>{c}</span>
                  ))}
                </div>
              </div>

              {/* Licenses */}
              <div className={styles.licensePills}>
                {['GST', 'IEC', 'MSME', 'FSSAI', 'APEDA', 'RCMC'].map(b => (
                  <span key={b} className={styles.licensePill}>{b}</span>
                ))}
              </div>

              {/* ── REAL GOOGLE MAP ── */}
              <div className={styles.mapWrapper}>
                <div className={styles.mapHeader}>
                  <span className={styles.mapPulse} />
                  <span className={styles.mapLabel}>📍 Ram Nagar, Coimbatore, TN</span>
                  <a
                    href="https://maps.google.com/?q=Ram+Nagar+Coimbatore+641009"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mapExternalLink}
                  >
                    Open Maps ↗
                  </a>
                </div>
                <div className={styles.mapFrame}>
                  <iframe
                    title="Global Zone Exim – Ram Nagar, Coimbatore"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.265!2d76.9614798!3d11.0117658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859004bb5b7e1%3A0xe307cf8f89a2de38!2sRam%20Nagar%2C%20Coimbatore%2C%20Tamil%20Nadu%20641009!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            {/* ── RIGHT: Multi-step form ── */}
            <div ref={r2} className="reveal reveal--right">
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY PARTNER ── */}
      <section className="section section--light" aria-labelledby="why-heading">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <p className="eyebrow" style={{ justifyContent: 'center' }}>Why Choose Us</p>
            <h2 id="why-heading" className="section-title" style={{ textAlign: 'center' }}>
              Why Partner with Global Zone Exim
            </h2>
          </div>
          <div className={styles.whyGrid}>
            {[
              { icon: '📜', t: 'Full Trade Documentation',     d: 'Zero-error export documentation from commercial invoice to bill of lading — handled in-house.' },
              { icon: '✅', t: 'Pre-Verified Supplier Network', d: 'Every supplier undergoes rigorous qualification before being admitted to our sourcing network.' },
              { icon: '🌐', t: 'Multi-Corridor Reach',          d: 'Active operations across Middle East, SE Asia, Africa and Europe with established freight partnerships.' },
              { icon: '🏛', t: 'Government Licensed',           d: 'Six official Indian government certifications — GST, IEC, MSME, FSSAI, APEDA and RCMC.' },
              { icon: '📦', t: 'End-to-End Execution',          d: 'From product identification through destination port delivery — fully managed under one partnership.' },
              { icon: '🤝', t: 'Long-Term Commitment',          d: 'We build durable institutional partnerships, not one-off transactions. Your growth is our growth.' },
            ].map(w => (
              <div key={w.t} className={styles.whyCard}>
                <div className={styles.whyIcon}>{w.icon}</div>
                <h3 className={styles.whyTitle}>{w.t}</h3>
                <p className={styles.whyDesc}>{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;