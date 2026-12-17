import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { enquire, newTab } from '../../data/site';
import { aroundKutch, oneWayRoutes } from '../../data/oneway';

/** Real city coordinates projected onto a schematic panel. Not to scale. */
const project = (lat: number, lon: number): [number, number] => [60 + ((lon - 69) / 5) * 480, 40 + ((24 - lat) / 5) * 330];
const BHUJ = project(23.24, 69.67);
const cities = oneWayRoutes.map((r) => ({ name: r.name, km: r.km, at: project(r.lat, r.lon) }));
const points = [
  'A single-direction trip, with no return plan needed',
  'Pickup from your home, hotel, airport or station',
  'A vehicle that suits your group size',
  'Every route also works in reverse',
];

const arc = (a: [number, number], b: [number, number]) => {
  const mx = (a[0] + b[0]) / 2; const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0]; const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const k = 0.22;
  return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${(mx + (dy / len) * len * k).toFixed(1)} ${(my - (dx / len) * len * k).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
};

/** An animated route preview: pick a city and watch the trip draw itself from Bhuj. */
export default function OneWayRoutes({ page = false }: { page?: boolean }) {
  const reduce = !!useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [rev, setRev] = useState(false);
  const [auto, setAuto] = useState(true);
  const city = cities[idx];
  const from = rev ? city.name : 'Bhuj';
  const to = rev ? 'Bhuj' : city.name;
  const d = useMemo(() => (rev ? arc(city.at, BHUJ) : arc(BHUJ, city.at)), [rev, city]);

  useEffect(() => {
    if (!auto || reduce) return;
    const t = window.setInterval(() => setIdx((v) => (v + 1) % cities.length), 4200);
    return () => window.clearInterval(t);
  }, [auto, reduce]);

  const pick = (k: number) => { setAuto(false); setIdx(k); };
  const dur = reduce ? 0 : 1.8;

  return (
    <section className={page ? 'section oneway oneway-page' : 'section oneway'} id={page ? 'one-way-routes' : 'one-way-taxi'} aria-labelledby="oneway-title">
      <div className="container oneway-grid">
        <div className="oneway-copy">
          <h2 id="oneway-title">{page ? 'Special one way routes from Bhuj' : 'One Way Cab Booking'}</h2>
          <p className="lead">{page ? 'Pick a city to see the route draw itself. Distances are approximate road kilometres, confirmed with you at enquiry.' : 'Book a taxi for one direction between the places you choose in Bhuj, Kutch and Gujarat. Share your route, date and group size, and we confirm the vehicle and the fare with you.'}</p>
          {page ? (
            <table className="km-table">
              <caption className="sr-only">Approximate distance from Bhuj</caption>
              <thead><tr><th scope="col">Route</th><th scope="col">Approx. distance</th></tr></thead>
              <tbody>
                {cities.map((c, k) => (
                  <tr key={c.name} className={k === idx ? 'is-on' : ''}>
                    <th scope="row"><button type="button" onClick={() => pick(k)}>Bhuj <ArrowRight size={13} aria-hidden="true" /> {c.name}</button></th>
                    <td>about {c.km} km</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <ul className="ticks">{points.map((p) => <li key={p}><Check size={18} aria-hidden="true" />{p}</li>)}</ul>
          )}
          <h3 className="oneway-sub">Around Kutch</h3>
          <ul className="oneway-chips">
            {aroundKutch.map((b) => <li key={b.name}><a href={enquire(`a one way cab from Bhuj to ${b.name}`)} {...newTab}>Bhuj <ArrowRight size={14} aria-hidden="true" /> {b.name}{page ? `, about ${b.km} km` : ''}</a></li>)}
          </ul>
          <div className="row">
            <a className="btn btn-green" href={enquire('a one way cab')} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Get a Fare Quote</a>
            {!page && <Link className="btn btn-ink" to="/services/one-way-taxi">View Service</Link>}
          </div>
        </div>

        <div className="rmap" onPointerEnter={() => setAuto(false)}>
          <div className="rmap-head">
            <span className="rmap-badge">Special one way route</span>
            <span className="rmap-km">about {city.km} km</span>
            <AnimatePresence mode="wait">
              <motion.p key={from + to} className="rmap-title" initial={{ opacity: 0, y: reduce ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -10 }} transition={{ duration: 0.35 }}>
                <span>{from}</span><ArrowRight size={26} aria-hidden="true" /><span>{to}</span>
              </motion.p>
            </AnimatePresence>
          </div>

          <svg key={`${idx}-${rev}`} className="rmap-svg" viewBox="0 0 600 410" role="img" aria-label={`Route preview from ${from} to ${to}. Schematic, not to scale.`}>
            <defs>
              <linearGradient id="rm-trail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb26b" /><stop offset="1" stopColor="#f47721" /></linearGradient>
              <filter id="rm-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
              <pattern id="rm-dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#ffffff22" /></pattern>
            </defs>
            <rect width="600" height="410" fill="url(#rm-dots)" />
            {cities.map((c, k) => (
              <g key={c.name} className={k === idx ? 'rm-city is-on' : 'rm-city'}>
                <circle cx={c.at[0]} cy={c.at[1]} r="5" />
                <text x={c.at[0] + 10} y={c.at[1] + 4}>{c.name}</text>
              </g>
            ))}
            <path d={d} className="rm-track" />
            <g>
                <motion.path d={d} className="rm-glow" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: dur, ease: 'easeInOut' }} filter="url(#rm-glow)" />
                <motion.path d={d} className="rm-line" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: dur, ease: 'easeInOut' }} />
                {!reduce && (
                  <g>
                    <circle r="12" className="rm-car-halo" /><circle r="6" className="rm-car" />
                    <animateMotion dur={`${dur}s`} fill="freeze" path={d} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.42 0 0.58 1" />
                  </g>
                )}
            </g>
            <g className="rm-bhuj">
              <circle cx={BHUJ[0]} cy={BHUJ[1]} r="16" className="rm-ping" />
              <circle cx={BHUJ[0]} cy={BHUJ[1]} r="8" />
              <text x={BHUJ[0] - 14} y={BHUJ[1] - 18} textAnchor="start">Bhuj</text>
            </g>
          </svg>

          <div className="rmap-tabs" role="tablist" aria-label="Choose a destination">
            {cities.map((c, k) => (
              <button key={c.name} type="button" role="tab" aria-selected={k === idx} className={k === idx ? 'is-on' : ''} onClick={() => pick(k)}>{c.name}</button>
            ))}
            <button type="button" className="rmap-swap" onClick={() => { setAuto(false); setRev((r) => !r); }} aria-pressed={rev} aria-label="Reverse direction">
              <ArrowLeftRight size={16} aria-hidden="true" /> Reverse
            </button>
          </div>
          <div className="rmap-foot">
            <a className="btn btn-green" href={enquire(`a one way cab from ${from} to ${to}`)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Book {from} to {to}</a>
            <span>Schematic route preview, not to scale. Fares are confirmed at enquiry.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
