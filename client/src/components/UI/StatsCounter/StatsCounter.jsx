import { motion } from 'framer-motion';
import useCounter from '../../../hooks/useCounter';
import styles from './StatsCounter.module.css';

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const StatItem = ({ target, suffix, label, desc }) => {
  const { count, ref } = useCounter(target);
  return (
    <motion.div ref={ref} className={styles.item} variants={itemVariants}>
      <div className={styles.value}>
        {count.toLocaleString()}<span className={styles.suffix}>{suffix}</span>
      </div>
      <div className={styles.label}>{label}</div>
      <div className={styles.desc}>{desc}</div>
    </motion.div>
  );
};

const StatsCounter = () => (
  <section className={`${styles.section}`}>
    <div className="container">
      <motion.div 
        className={styles.inner}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          visible: { transition: { staggerChildren: 0.1 } }
        }}
      >
        <StatItem target={28}  suffix="+"  label="Countries Served"       desc="Active export corridors across 4 continents" />
        <StatItem target={4800} suffix="+"  label="Metric Tons Exported"   desc="Successfully shipped across global markets" />
        <StatItem target={120} suffix="+"  label="Verified Partners"      desc="Pre-qualified suppliers & logistics providers" />
        <StatItem target={6}   suffix=""   label="Gov't Certifications"   desc="GST · IEC · MSME · FSSAI · APEDA · RCMC" />
      </motion.div>
    </div>
  </section>
);

export default StatsCounter;
