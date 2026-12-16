import { useRef } from 'react';
import { Car } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** A car drives along a dashed road as the page scrolls past. */
export default function RoadDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const left = useTransform(scrollYProgress, [0, 1], reduce ? ['45%', '45%'] : ['-6%', '100%']);
  return (
    <div className="road" ref={ref} aria-hidden="true">
      <div className="road-line" />
      <motion.span className="road-car" style={{ left }}><Car size={34} strokeWidth={1.6} /></motion.span>
    </div>
  );
}
