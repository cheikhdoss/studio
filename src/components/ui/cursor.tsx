"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).getPropertyValue('cursor') === 'pointer'
      );
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      animate={{
        x: position.x,
        y: position.y,
        scale: isPointer ? 1.5 : 1,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
        <div className={`
            w-8 h-8 rounded-full 
            bg-primary/20
            border-2 border-primary
            transition-transform duration-200 ease-in-out
            absolute top-0 left-0
            -translate-x-1/2 -translate-y-1/2
            `} 
        />
    </motion.div>
  );
};
