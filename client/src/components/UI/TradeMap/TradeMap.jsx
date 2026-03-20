import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './TradeMap.module.css';

const routes = [
  { id: 'me',  label: 'Middle East',   x: '62%', y: '42%', desc: 'UAE, Saudi Arabia, Qatar, Oman' },
  { id: 'eu',  label: 'Europe',         x: '44%', y: '20%', desc: 'Germany, Netherlands, UK, France' },
  { id: 'sea', label: 'Southeast Asia', x: '78%', y: '52%', desc: 'Malaysia, Singapore, Indonesia' },
  { id: 'af',  label: 'Africa',         x: '47%', y: '60%', desc: 'Kenya, Nigeria, Ethiopia, Tanzania' },
];

const TradeMap = () => {
  const [active, setActive] = useState(null);
  // India origin point
  const origin = { x: '71%', y: '48%' };

  return (
    <motion.div 
      className={styles.wrap}
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <svg className={styles.svg} viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" aria-label="Global trade routes from India">
        <defs>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D6EFD" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0D6EFD" stopOpacity="0.2" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* ── Continents ── */}
        <path d="M380 60 L420 55 L450 65 L470 58 L480 70 L490 65 L500 72 L510 68 L520 75 L515 85 L500 90 L490 85 L480 90 L470 95 L460 88 L450 92 L440 88 L430 95 L420 88 L410 90 L400 85 L390 78 L380 72 Z" fill="#e5e7eb" opacity="0.6"/>
        <path d="M500 55 L560 48 L620 52 L680 58 L730 65 L760 75 L780 90 L770 108 L750 115 L720 110 L700 120 L680 115 L660 122 L640 115 L620 120 L600 112 L580 118 L560 112 L540 105 L520 110 L510 102 L500 95 L490 88 L495 72 Z" fill="#e5e7eb" opacity="0.6"/>
        <path d="M660 118 L680 115 L700 120 L710 135 L715 150 L705 165 L695 175 L685 168 L675 172 L668 160 L660 148 L655 135 Z" fill="#dbeafe" opacity="0.9" stroke="#0D6EFD" strokeWidth="1"/>
        <path d="M410 155 L440 148 L470 152 L490 160 L500 175 L498 200 L490 220 L478 235 L462 240 L448 235 L435 238 L422 230 L415 215 L410 195 L408 175 Z" fill="#e5e7eb" opacity="0.6"/>
        <path d="M740 130 L770 125 L800 132 L820 145 L810 158 L790 162 L770 158 L755 150 L745 142 Z" fill="#e5e7eb" opacity="0.6"/>
        <path d="M580 125 L620 120 L640 128 L650 140 L640 152 L625 155 L610 148 L595 150 L582 142 L578 132 Z" fill="#e5e7eb" opacity="0.7"/>

        {/* ── Trade Route Lines ── */}
        {routes.map(r => {
          const ox = parseFloat(origin.x) * 10;
          const oy = parseFloat(origin.y) * 5;
          const dx = parseFloat(r.x) * 10;
          const dy = parseFloat(r.y) * 5;
          const mx = (ox + dx) / 2;
          const my = Math.min(oy, dy) - 60;
          return (
            <g key={r.id}>
              <path
                id={`route-${r.id}`}
                d={`M${ox},${oy} Q${mx},${my} ${dx},${dy}`}
                fill="none"
                stroke="#0D6EFD"
                strokeWidth={active === r.id ? 2 : 1}
                strokeOpacity={active === r.id ? 0.9 : 0.3}
                strokeDasharray={active === r.id ? 'none' : '6 4'}
                filter={active === r.id ? 'url(#glow)' : 'none'}
                style={{ transition: 'all 0.3s ease' }}
              />
              {active === r.id && (
                <circle r="4" fill="#0D6EFD" filter="url(#glow)">
                  <animateMotion dur="1.5s" repeatCount="indefinite">
                    <mpath href={`#route-${r.id}`} />
                  </animateMotion>
                </circle>
              )}
            </g>
          );
        })}

        {/* Origin dot */}
        <circle cx={parseFloat(origin.x)*10} cy={parseFloat(origin.y)*5} r="8" fill="#0D6EFD" filter="url(#glow)">
          <animate attributeName="r" values="7;10;7" dur="2s" repeatCount="indefinite"/>
        </circle>
        <text x={parseFloat(origin.x)*10 + 14} y={parseFloat(origin.y)*5 - 10} fill="#0D6EFD" fontSize="11" fontWeight="700" fontFamily="'DM Mono', monospace">INDIA</text>

        {/* Destinations */}
        {routes.map(r => (
          <g key={`dot-${r.id}`} onMouseEnter={() => setActive(r.id)} onMouseLeave={() => setActive(null)} style={{ cursor: 'pointer' }}>
            <circle cx={parseFloat(r.x)*10} cy={parseFloat(r.y)*5} r={active === r.id ? 8 : 5} fill={active === r.id ? '#0D6EFD' : '#6b7280'} style={{ transition: 'all 0.2s' }} filter={active === r.id ? 'url(#glow)' : 'none'} />
          </g>
        ))}
      </svg>

      <div className={styles.labels}>
        {routes.map(r => (
          <div
            key={r.id}
            className={`${styles.label} ${active === r.id ? styles.labelActive : ''}`}
            style={{ left: r.x, top: r.y }}
            onMouseEnter={() => setActive(r.id)}
            onMouseLeave={() => setActive(null)}
          >
            <div className={styles.labelDot} />
            <div className={styles.labelText}>
              <span className={styles.labelName}>{r.label}</span>
              <span className={styles.labelDesc}>{r.desc}</span>
            </div>
          </div>
        ))}
        <div className={styles.origin}>
          <span>🇮🇳 Origin: Coimbatore, India</span>
        </div>
      </div>
    </motion.div>
  );
};

export default TradeMap;
