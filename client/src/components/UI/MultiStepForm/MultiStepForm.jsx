import React, { useState } from 'react';
import styles from './MultiStepForm.module.css';

const sanitize = s => String(s).replace(/[<>"'`&]/g, c => ({ '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;', '`':'&#96;', '&':'&amp;' }[c]));

const INTERESTS = [
  { id: 'agro', label: 'Agro & Food Commodities', icon: '🌾' },
  { id: 'industrial', label: 'Industrial & Infrastructure', icon: '⚙️' },
  { id: 'consumer', label: 'Consumer & Retail', icon: '🛍' },
  { id: 'custom', label: 'Custom Procurement', icon: '🤝' },
];

const VOLUMES = ['< 1 Metric Ton', '1–10 MT', '10–100 MT', '100+ MT'];

const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [interest, setInterest] = useState('');
  const [volume, setVolume] = useState('');
  const [fields, setFields] = useState({ name: '', company: '', email: '', phone: '', country: '', message: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleField = e => {
    const { name, value } = e.target;
    setFields(f => ({ ...f, [name]: sanitize(value) }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const validateStep2 = () => {
    const e = {};
    if (!fields.name.trim()) e.name = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) e.email = 'Valid email required';
    if (!fields.country.trim()) e.country = 'Required';
    if (!fields.message.trim() || fields.message.length < 15) e.message = 'Minimum 15 characters';
    return e;
  };

  const nextStep = () => {
    if (step === 1 && !interest) return;
    setStep(2);
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validateStep2();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1800);
  };

  if (done) return (
    <div className={styles.success}>
      <div className={styles.successIcon}>✓</div>
      <h3>Inquiry Received</h3>
      <p>Our trade specialists will respond within 24 business hours with a structured proposal tailored to your requirements.</p>
      <button className="cta-primary" onClick={() => { setDone(false); setStep(1); setInterest(''); setVolume(''); setFields({ name:'',company:'',email:'',phone:'',country:'',message:'' }); }}>
        Submit Another Inquiry
      </button>
    </div>
  );

  return (
    <div className={styles.wrap}>
      {/* Progress bar */}
      <div className={styles.progress}>
        <div className={styles.progressBar} style={{ width: step === 1 ? '50%' : '100%' }} />
      </div>

      {/* Step indicators */}
      <div className={styles.steps}>
        {[1, 2].map(s => (
          <div key={s} className={`${styles.stepDot} ${step >= s ? styles.stepDotActive : ''}`}>
            <span>{s}</span>
            <div className={styles.stepLabel}>{s === 1 ? 'Interest' : 'Your Details'}</div>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className={styles.stepPane}>
          <h3 className={styles.stepTitle}>What can we help you source?</h3>
          <p className={styles.stepSub}>Select the trade division most relevant to your requirements.</p>
          <div className={styles.interestGrid}>
            {INTERESTS.map(int => (
              <button
                key={int.id}
                type="button"
                className={`${styles.interestCard} ${interest === int.id ? styles.interestCardActive : ''}`}
                onClick={() => setInterest(int.id)}
              >
                <span className={styles.interestIcon}>{int.icon}</span>
                <span className={styles.interestLabel}>{int.label}</span>
                {interest === int.id && <span className={styles.interestCheck}>✓</span>}
              </button>
            ))}
          </div>

          <div className={styles.volumeRow}>
            <label className={styles.fieldLabel}>Estimated Volume / Order Size</label>
            <div className={styles.volumeOptions}>
              {VOLUMES.map(v => (
                <button key={v} type="button" className={`${styles.volumeBtn} ${volume === v ? styles.volumeBtnActive : ''}`} onClick={() => setVolume(v)}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          <button className={`cta-primary ${!interest ? styles.disabled : ''}`} onClick={nextStep} disabled={!interest}>
            Continue → Details
          </button>
        </div>
      )}

      {step === 2 && (
        <form className={styles.stepPane} onSubmit={handleSubmit} noValidate>
          <button type="button" className={styles.backBtn} onClick={() => setStep(1)}>← Back</button>
          <h3 className={styles.stepTitle}>Tell us about your business</h3>
          <p className={styles.stepSub}>Submitting for: <strong>{INTERESTS.find(i=>i.id===interest)?.label}</strong>{volume ? ` · ${volume}` : ''}</p>

          <div className={styles.fieldRow}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="f-name">Full Name *</label>
              <input id="f-name" name="name" type="text" value={fields.name} onChange={handleField} placeholder="Your full name" className={errors.name ? styles.fieldError : ''} />
              {errors.name && <span className={styles.errMsg}>{errors.name}</span>}
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="f-company">Company</label>
              <input id="f-company" name="company" type="text" value={fields.company} onChange={handleField} placeholder="Company or organization" />
            </div>
          </div>
          <div className={styles.fieldRow}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="f-email">Email Address *</label>
              <input id="f-email" name="email" type="email" value={fields.email} onChange={handleField} placeholder="you@company.com" className={errors.email ? styles.fieldError : ''} />
              {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="f-phone">Phone / WhatsApp</label>
              <input id="f-phone" name="phone" type="tel" value={fields.phone} onChange={handleField} placeholder="+1 234 567 8900" />
            </div>
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel} htmlFor="f-country">Country *</label>
            <input id="f-country" name="country" type="text" value={fields.country} onChange={handleField} placeholder="Your country" className={errors.country ? styles.fieldError : ''} />
            {errors.country && <span className={styles.errMsg}>{errors.country}</span>}
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel} htmlFor="f-message">Trade Requirements *</label>
            <textarea id="f-message" name="message" rows={4} value={fields.message} onChange={handleField} placeholder="Describe your product requirements, specifications, and destination market..." className={errors.message ? styles.fieldError : ''} />
            {errors.message && <span className={styles.errMsg}>{errors.message}</span>}
          </div>
          <button type="submit" className="cta-primary" disabled={loading}>
            {loading ? <span className={styles.spinner} /> : null}
            {loading ? 'Submitting...' : 'Submit Trade Inquiry'}
          </button>
        </form>
      )}
    </div>
  );
};

export default MultiStepForm;
