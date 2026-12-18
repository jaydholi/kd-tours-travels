import { motion, useReducedMotion } from 'framer-motion';

/** Seamless, continuous twin-line destination ticker. */
export default function BigWords() {
  const reduce = useReducedMotion();
  const firstLine = 'Kutch · Bhuj · Mandvi · White Rann · Kutch · Bhuj · Mandvi · White Rann · ';
  const secondLine = 'Explore · Travel · Discover · Explore · Travel · Discover · ';

  return (
    <section
      className={reduce ? 'bigwords bigwords-static' : 'bigwords bigwords-continuous'}
      aria-label="Kutch, Bhuj, Mandvi, White Rann. Explore, travel and discover."
    >
      <motion.div
        className="bigwords-track bigwords-track-one"
        aria-hidden="true"
        initial={false}
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={reduce ? undefined : { duration: 34, ease: 'linear', repeat: Infinity }}
      >
        <p>{firstLine}</p>
        <p>{firstLine}</p>
      </motion.div>
      <motion.div
        className="bigwords-track bigwords-track-two"
        aria-hidden="true"
        initial={reduce ? false : { x: '-50%' }}
        animate={reduce ? undefined : { x: '0%' }}
        transition={reduce ? undefined : { duration: 40, ease: 'linear', repeat: Infinity }}
      >
        <p className="solid">{secondLine}</p>
        <p className="solid">{secondLine}</p>
      </motion.div>
    </section>
  );
}
