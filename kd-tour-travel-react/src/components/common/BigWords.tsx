import { motion, useReducedMotion } from 'framer-motion';

/** Two independently moving, seamless destination ribbons. */
export default function BigWords() {
  const reduce = useReducedMotion();
  const firstLine = 'Kutch · Bhuj · Mandvi · White Rann · ';
  const secondLine = 'Explore · Travel · Discover · ';

  return (
    <section
      className={reduce ? 'bigwords bigwords-static' : 'bigwords bigwords-continuous'}
      aria-label="Kutch, Bhuj, Mandvi, White Rann. Explore, travel and discover."
    >
      <motion.div
        className="bigwords-track"
        aria-hidden="true"
        initial={false}
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={reduce ? undefined : { duration: 34, ease: 'linear', repeat: Infinity }}
      >
        <p>{firstLine}</p>
        {!reduce && <p>{firstLine}</p>}
      </motion.div>
      <motion.div
        className="bigwords-track"
        aria-hidden="true"
        initial={false}
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={reduce ? undefined : { duration: 28, ease: 'linear', repeat: Infinity }}
      >
        <p className="solid">{secondLine}</p>
        {!reduce && <p className="solid">{secondLine}</p>}
      </motion.div>
    </section>
  );
}
