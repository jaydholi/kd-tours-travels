import { useReducedMotion } from 'framer-motion';

/** Seamless, continuous twin-line destination ticker. */
export default function BigWords() {
  const reduce = useReducedMotion();
  return (
    <div className={reduce ? 'bigwords bigwords-static' : 'bigwords bigwords-continuous'} aria-label="Kutch, Bhuj, Mandvi, White Rann. Explore, travel and discover.">
      <div className="bigwords-track bigwords-track-one" aria-hidden="true">
        <p>Kutch · Bhuj · Mandvi · White Rann · Kutch · Bhuj · Mandvi · White Rann · </p>
        <p>Kutch · Bhuj · Mandvi · White Rann · Kutch · Bhuj · Mandvi · White Rann · </p>
      </div>
      <div className="bigwords-track bigwords-track-two" aria-hidden="true">
        <p className="solid">Explore · Travel · Discover · Explore · Travel · Discover · </p>
        <p className="solid">Explore · Travel · Discover · Explore · Travel · Discover · </p>
      </div>
    </div>
  );
}
