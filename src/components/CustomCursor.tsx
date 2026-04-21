'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // useSpring for smooth crosshair following
  const smoothX = useSpring(mouseX, { stiffness: 500, damping: 28, mass: 1 });
  const smoothY = useSpring(mouseY, { stiffness: 500, damping: 28, mass: 1 });

  // Only render on desktop to prevent mobile touch issues
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (!isDesktop) return;

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over links or interactive elements
      const isInteractive = target.closest('a') !== null || 
                            target.closest('button') !== null || 
                            target.closest('input') !== null || 
                            target.closest('textarea') !== null || 
                            target.tagName.toLowerCase() === 'a' || 
                            target.tagName.toLowerCase() === 'button';
      setIsHovering(isInteractive);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isDesktop]);

  if (!isDesktop) return null;

  return (
    <motion.div
      style={{
        x: smoothX,
        y: smoothY,
        opacity: isVisible ? 1 : 0
      }}
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center -ml-4 -mt-4"
    >
      <motion.div
        animate={{
          scale: isHovering ? 1.5 : 1,
          rotate: isHovering ? 90 : 0,
          color: isHovering ? '#e8620a' : '#f0ede8'
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative w-4 h-4 flex items-center justify-center text-current"
      >
        {/* Horizontal Line */}
        <div className="absolute w-full h-[1px] bg-current" />
        {/* Vertical Line */}
        <div className="absolute h-full w-[1px] bg-current" />
      </motion.div>
    </motion.div>
  );
}