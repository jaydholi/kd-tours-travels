import { useEffect, useRef, useState } from 'react';
import { destinations, services } from '../../data/site';
import { packagePages } from '../../data/pages';

function Count({ to, on }: { to: number; on: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setV(Math.round((1 - Math.pow(1 - k, 3)) * to));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return <>{v}</>;
}

/** Counts up figures that describe this website's own offer. */
export default function Stats() {
  const ref = useRef<HTMLUListElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const items: [number, string][] = [[services.length, 'Travel services'], [5, 'Vehicle options'], [packagePages.length, 'Tour packages'], [destinations.length, 'Kutch places to visit']];
  return (
    <section className="stats" aria-label="At a glance">
      <ul className="container stats-grid" ref={ref}>
        {items.map(([n, l]) => <li key={l}><strong><Count to={n} on={on} /></strong><span>{l}</span></li>)}
      </ul>
    </section>
  );
}
