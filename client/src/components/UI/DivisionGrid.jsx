import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import styles from './DivisionGrid.module.css';

/* ── Animation Variants ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,   // Each card appears 0.2s after the previous
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden:  { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

/* ── Single Card ── */
const DivisionCard = ({ iconName, title, desc, accent, to }) => (
  <motion.div
    variants={cardVariants}
    whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
  >
    <Link to={to} className={styles.divCard} style={{ '--acc': accent }}>
      <div className={styles.divCardIcon}>
        <Icon name={iconName} size={32} strokeWidth={1.5} color={accent} />
      </div>
      <h3 className={styles.divCardTitle}>{title}</h3>
      <p className={styles.divCardDesc}>{desc}</p>
      <span className={styles.divCardArrow}>→</span>
    </Link>
  </motion.div>
);

/* ── Grid ── */
const DivisionGrid = () => {
  const divisions = [
    {
      iconName: 'wheat',
      title: 'Agro & Food Commodities',
      desc: 'Premium agricultural produce sourced from verified networks, processed in compliance with international export standards.',
      accent: '#16a34a',
      to: '/services'
    },
    {
      iconName: 'settings',
      title: 'Industrial & Infrastructure Supplies',
      desc: 'Strategic sourcing of raw materials, engineered components, and construction materials aligned with global specifications.',
      accent: '#d97706',
      to: '/services'
    },
    {
      iconName: 'shopping-bag',
      title: 'Consumer & Retail Merchandise',
      desc: 'FMCG, textiles, and private-label sourcing solutions tailored for multinational distributors and retail chains.',
      accent: '#7c3aed',
      to: '/services'
    },
    {
      iconName: 'handshake',
      title: 'Custom Procurement & Contract Sourcing',
      desc: 'Tailored frameworks for OEM contracts, bulk supply programs, and strategic long-term trade partnerships.',
      accent: '#0D6EFD',
      to: '/services'
    }
  ];

  return (
    <motion.div
      className={styles.divGrid}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {divisions.map((div, index) => (
        <DivisionCard key={index} {...div} />
      ))}
    </motion.div>
  );
};

export default DivisionGrid;
