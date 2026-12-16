import { Link } from 'react-router-dom';

const ALT = 'KD Tours & Travels — Meghpar Kutch';

/**
 * Transparent logo that follows the theme. `onDark` pins the white-on-dark artwork
 * (used in the always-dark footer); otherwise the light/dark pair switches with data-theme.
 */
export default function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link className="brand" to="/" aria-label="KD Tours and Travels home">
      {onDark ? (
        <img className="brand-image" src="/kd-logo-on-dark.svg" width="725" height="268" alt={ALT} />
      ) : (
        <>
          <img className="brand-image logo-on-light" src="/kd-logo-on-light.svg" width="725" height="268" alt={ALT} />
          <img className="brand-image logo-on-dark" src="/kd-logo-on-dark.svg" width="725" height="268" alt="" aria-hidden="true" loading="lazy" />
        </>
      )}
    </Link>
  );
}
