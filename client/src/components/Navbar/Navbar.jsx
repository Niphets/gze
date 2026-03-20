import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

const links = [
  { to: '/',        label: 'Home'     },
  { to: '/about',   label: 'About'    },
  { to: '/services',label: 'Services' },
  { to: '/products',label: 'Products' },
  { to: '/contact', label: 'Contact'  },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const location                = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => setOpen(false), [location]);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`} role="banner">
      <div className={`container ${styles.inner}`}>

        {/* Brand */}
       <Link to="/" className={styles.brand} aria-label="Global Zone Exim Home">
  <div className={styles.logoMark}>
    <img src="/Assets/logo/Global Zone Exim.jpeg" alt="Global Zone Exim Logo" className={styles.logoImg}/>
  </div>

  <div className={styles.brandText}>
    <span className={styles.brandName}>Global Zone</span>
    <span className={styles.brandSub}>EXIM</span>
  </div>
</Link>

        {/* Desktop nav */}
        <nav className={`${styles.links} ${open ? styles.linksOpen : ''}`} aria-label="Main navigation">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`${styles.link} ${location.pathname === to ? styles.linkActive : ''}`}
            >
              {label}
            </Link>
          ))}
          <Link to="/contact" className={styles.navCta}>
            Get a Quote
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${open ? styles.hamburgerOpen : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
