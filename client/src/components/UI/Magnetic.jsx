import React, { useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const Magnetic = ({ children, strength = 0.35 }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * strength;
    const y = (clientY - (top + height / 2)) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const springConfig = { damping: 15, stiffness: 150 };
  const animatedX = useSpring(position.x, springConfig);
  const animatedY = useSpring(position.y, springConfig);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: animatedX,
        y: animatedY,
        display: 'inline-block'
      }}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
