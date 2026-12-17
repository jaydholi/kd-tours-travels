import { useRef } from 'react';
import { MessageCircle, CarFront, BadgeCheck, MapPinned } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const steps = [
  [MessageCircle, 'Tell us your plan', 'Call or WhatsApp with your route, dates and group size.'],
  [CarFront, 'We suggest a vehicle', 'Car, Tempo Traveller, Urbania or mini bus, to suit your group.'],
  [BadgeCheck, 'Confirm the details', 'We confirm the trip details with you directly before you travel.'],
  [MapPinned, 'Enjoy the journey', 'Travel across Bhuj, Kutch and Gujarat in comfort.'],
] as const;

/** A route line that draws itself as you scroll, lighting each stop. */
export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const height = useTransform(p, [0, 1], ['0%', '100%']);
  return (
    <section className="section journey" aria-labelledby="journey-title">
      <div className="container">
        <header className="head">
          <h2 id="journey-title">Your Trip, Step by Step</h2>
          <p>From first message to the road, here is how we work with you.</p>
        </header>
        <div className="route" ref={ref}>
          <div className="route-rail" aria-hidden="true"><motion.span style={{ height: reduce ? '100%' : height }} /></div>
          <ol>
            {steps.map(([Icon, t, d], i) => (
              <li key={t} className={i % 2 ? 'right' : ''}>
                <span className="route-node"><Icon size={22} aria-hidden="true" /></span>
                <div className="route-card"><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
