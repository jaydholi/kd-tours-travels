import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Oversized outlined place names sliding in opposite directions on scroll. */
export default function BigWords() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const a = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['10%', '-30%']);
  const b = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-35%', '5%']);
  return (
    <div className="bigwords" ref={ref} aria-hidden="true">
      <motion.p style={{ x: a }}>Kutch · Bhuj · Mandvi · White Rann · Kutch · Bhuj</motion.p>
      <motion.p className="solid" style={{ x: b }}>Explore · Travel · Discover · Explore · Travel</motion.p>
    </div>
  );
}
