export default function Brand({ light = true }: { light?: boolean }) {
  return <a className={`brand ${light ? 'brand-light' : 'brand-dark'}`} href="#home" aria-label="KD Tours and Travels home">
    <img className="brand-image" src="/kd-brand-logo.webp" alt="KD Tours & Travels — Meghpar Kutch" />
  </a>;
}
