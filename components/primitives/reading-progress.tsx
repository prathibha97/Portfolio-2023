'use client';

import { motion, useScroll } from 'motion/react';

export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
      className="fixed left-0 right-0 top-0 z-[120] h-[2px] bg-[var(--color-ink)] origin-left"
    />
  );
}
