import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail, Facebook, Instagram } from 'lucide-react';
import styles from './SocialSidebar.module.css';

const socialLinks = [
  { 
    name: 'LinkedIn', 
    icon: <Linkedin size={20} />, 
    url: 'https://www.linkedin.com/in/global-zone-exim-55a23a393',
    label: 'Connect on LinkedIn',
    class: styles.linkedin
  },
  { 
    name: 'Mail', 
    icon: <Mail size={20} />, 
    url: 'mailto:globalzoneexim@gmail.com',
    label: 'Email Us',
    class: styles.mail
  },
  { 
    name: 'Facebook', 
    icon: <Facebook size={20} />, 
    url: '#',
    label: 'Follow on Facebook',
    class: styles.facebook
  },
  { 
    name: 'Instagram', 
    icon: <Instagram size={20} />, 
    url: '#',
    label: 'Follow on Instagram',
    class: styles.instagram
  },
];

const SocialSidebar = () => {
  return (
    <motion.div 
      className={styles.sidebar}
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.1,
            delayChildren: 1.2 // Reveal after hero animations
          }
        }
      }}
    >
      {socialLinks.map((link) => (
        <motion.div 
          key={link.name}
          className={styles.itemWrapper}
          variants={{
            hidden: { opacity: 0, x: -30 },
            visible: { opacity: 1, x: 0 }
          }}
        >
          <motion.a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className={`${styles.iconContainer} ${link.class}`}
            whileHover="hover"
          >
            <svg className={styles.glowSvg} viewBox="0 0 44 44">
              <motion.rect 
                x="1" y="1" width="42" height="42" rx="6"
                className={styles.glowPath}
                variants={{
                  hidden: { pathLength: 0, opacity: 0 },
                  hover: { pathLength: 1, opacity: 1 }
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </svg>
            <motion.div variants={{ hover: { scale: 1.2 } }} style={{ zIndex: 2 }}>
              {link.icon}
            </motion.div>
            
            <motion.span 
              className={styles.pillLabel}
              variants={{
                hidden: { opacity: 0, x: -10, pointerEvents: 'none' },
                hover: { opacity: 1, x: 12, pointerEvents: 'auto' }
              }}
              initial="hidden"
            >
              {link.label}
            </motion.span>
          </motion.a>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SocialSidebar;
