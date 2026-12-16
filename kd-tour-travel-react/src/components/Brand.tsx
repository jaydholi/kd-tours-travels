import { Link } from 'react-router-dom';

export default function Brand({ light = true }: { light?: boolean }) {
  return <Link className={`brand ${light ? 'brand-light' : 'brand-dark'}`} to="/" aria-label="KD Tours and Travels home">
    <img className="brand-image" src="/kd-brand-logo.svg" width="725" height="268" alt="KD Tours & Travels — Meghpar Kutch" />
  </Link>;
}
