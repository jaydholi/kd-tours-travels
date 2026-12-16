import { Compass } from 'lucide-react';
import { services } from '../../data/site';

const items = [...services.map((s) => s.title), 'Bhuj', 'Mandvi', 'White Rann', 'Kala Dungar'];

/** Endless ribbon of services and places. The second copy is hidden from assistive tech. */
export default function Marquee() {
  const row = (hidden?: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => <li key={t}><Compass size={16} aria-hidden="true" />{t}</li>)}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label="Services and destinations">
      <div className="marquee-track">{row()}{row(true)}</div>
    </div>
  );
}
