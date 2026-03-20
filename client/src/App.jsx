import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Cursor   from './components/UI/Cursor/Cursor';
import Navbar   from './components/Navbar/Navbar';
import Footer   from './components/Footer/Footer';
import Home     from './pages/Home/Home';
import About    from './pages/About/About';
import Services from './pages/Services/Services';
import Products from './pages/Products/Products';
import Contact  from './pages/Contact/Contact';
import SmoothScroll from './components/UI/SmoothScroll/SmoothScroll';
import { motion, AnimatePresence } from 'framer-motion';
import WhatsAppWidget from './components/UI/WhatsAppWidget';
import SocialSidebar from './components/SocialSidebar';
import './styles/global.css';

/* Scroll to top on route change */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
};

/* Skip to main content for accessibility */
const SkipLink = () => (
  <a
    href="#main-content"
    style={{
      position:'fixed', top:'-100%', left:'16px', zIndex:10000,
      background:'var(--c-primary)', color:'white',
      padding:'10px 20px', borderRadius:'4px', fontWeight:700, fontSize:'0.85rem',
      transition:'top 0.1s',
    }}
    onFocus={e => { e.target.style.top = '16px'; }}
    onBlur={e  => { e.target.style.top = '-100%'; }}
  >
    Skip to main content
  </a>
);

const AppInner = () => {
  const location = useLocation();

  return (
    <SmoothScroll>
      <SkipLink />
      <SocialSidebar />
      <Cursor />
      <ScrollToTop />
      <Navbar />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <Routes location={location} key={location.pathname}>
            <Route path="/"         element={<Home />}     />
            <Route path="/about"    element={<About />}    />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact"  element={<Contact />}  />
            <Route path="*"         element={<Home />}     />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <Footer />
      <WhatsAppWidget />
    </SmoothScroll>
  );
};

const App = () => (
  <BrowserRouter>
    <AppInner />
  </BrowserRouter>
);

export default App;
