import { useEffect } from 'react';

// Lightweight smooth scroll — no external lib required
const useSmoothScroll = () => {
  useEffect(() => {
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;
    const ease = 0.1;

    const onWheel = (e) => {
      e.preventDefault();
      targetY = Math.max(0, Math.min(document.body.scrollHeight - window.innerHeight, targetY + e.deltaY * 1.2));
    };

    const animate = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) { currentY = targetY; }
      else { currentY += diff * ease; }
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(animate);
    };

    // Only enable on desktop
    const mq = window.matchMedia('(min-width: 769px)');
    if (mq.matches) {
      window.addEventListener('wheel', onWheel, { passive: false });
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      window.removeEventListener('wheel', onWheel);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);
};

export default useSmoothScroll;
