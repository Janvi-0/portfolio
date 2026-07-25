import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.dataset.cursor === 'hover'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block">
      {/* Outer Indigo Ring */}
      <motion.div
        className="absolute rounded-full border border-indigo-500/40 bg-indigo-500/5 backdrop-blur-[1px]"
        animate={{
          x: mousePosition.x - (isHovered ? 24 : 14),
          y: mousePosition.y - (isHovered ? 24 : 14),
          width: isHovered ? 48 : 28,
          height: isHovered ? 48 : 28,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.1 }}
      />
      {/* Center Purple Dot */}
      <motion.div
        className="absolute rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-md shadow-indigo-500/30"
        animate={{
          x: mousePosition.x - (isHovered ? 5 : 3),
          y: mousePosition.y - (isHovered ? 5 : 3),
          width: isHovered ? 10 : 6,
          height: isHovered ? 10 : 6,
        }}
        transition={{ type: 'spring', damping: 35, stiffness: 450 }}
      />
    </div>
  );
};
