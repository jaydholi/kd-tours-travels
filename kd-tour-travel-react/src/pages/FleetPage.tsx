import { useState } from 'react';
import { Check, MessageCircle, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicePath } from '../data/pages';
import { enquire, newTab } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Vehicle from '../components/common/Vehicle';
import CtaBand from '../components/common/CtaBand';
import { fleet } from '../components/home/Fleet';

/** Plain-language group fit. No seat counts are claimed; the vehicle is confirmed at enquiry. */
const fit: Record<string, { group: string; best: string; sizes: string[] }> = {
  Cars: { group: 'Small groups', best: 'City rides, airport transfers and outstation trips', sizes: ['small'] },
  SUVs: { group: 'Families', best: 'Family travel and longer road journeys', sizes: ['small', 'family'] },
  'Tempo Traveller': { group: 'Mid-size groups', best: 'Friends, families and Kutch group tours', sizes: ['family', 'group'] },
  'Force Urbania': { group: 'Mid to large groups', best: 'Premium group travel, functions and events', sizes: ['group'] },
  'Mini Bus': { group: 'Large groups', best: 'Events, weddings and group tours', sizes: ['group', 'large'] },
};
const sizes = [
  { id: 'all', label: 'Show all' },
  { id: 'small', label: 'Couple or small family' },
  { id: 'family', label: 'Family with luggage' },
  { id: 'group', label: 'Friends or relatives group' },
  { id: 'large', label: 'Big group or event' },
];

export default function FleetPage() {
  usePageMeta('Our Fleet | KD Tours & Travels', 'Cars, SUVs, Tempo Traveller, Force Urbania and mini bus options for travel in Kutch and Gujarat.');
  const [pick, setPick] = useState('all');
  return (
    <main id="main">
      <PageHero title="Our Fleet" lead="Tell us your group size and route, and we will confirm which vehicle suits the trip." bg="Mandvi Beach.jpg" trail={[{ label: 'Fleet' }]} />

      <section className="section fleet-showcase" aria-labelledby="fleet-pick">
        <div className="container">
          <header className="head">
            <h2 id="fleet-pick">Who is travelling?</h2>
            <p>Choose your group and we highlight the vehicles that suit it.</p>
          </header>
          <div className="fleet-chips" role="group" aria-label="Choose your group">
            {sizes.map((s) => (
              <button key={s.id} type="button" className={pick === s.id ? 'is-on' : ''} aria-pressed={pick === s.id} onClick={() => setPick(s.id)}>
                {s.id !== 'all' && <Users size={15} aria-hidden="true" />}{s.label}
              </button>
            ))}
          </div>

          <ul className="fleet-grid">
            {fleet.map((f) => {
              const info = fit[f.title];
              const match = pick === 'all' || info.sizes.includes(pick);
              return (
                <li key={f.title} className={`fleet-card${match ? '' : ' is-dim'}${pick !== 'all' && match ? ' is-match' : ''}`}>
                  <div className="stage"><Vehicle kind={f.art} label={f.title} /></div>
                  {pick !== 'all' && match && <span className="fleet-flag">Good fit</span>}
                  <div className="fleet-body">
                    <p className="fleet-group"><Users size={15} aria-hidden="true" /> {info.group}</p>
                    <h3>{f.title}</h3>
                    <p className="fleet-best">{info.best}</p>
                    <ul className="ticks">{f.points.map((p) => <li key={p}><Check size={16} aria-hidden="true" />{p}</li>)}</ul>
                    <div className="row">
                      <a className="btn btn-green" href={enquire(`the ${f.title} option`)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Book Now</a>
                      <Link className="btn btn-ink" to={servicePath(f.service)}>View Service</Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="note">Photos are representative. Vehicle availability and specifications are confirmed at enquiry.</p>
        </div>
      </section>

      <section className="section tinted" aria-labelledby="fleet-compare">
        <div className="container">
          <header className="head"><h2 id="fleet-compare">Compare at a glance</h2></header>
          <div className="fleet-table-wrap">
            <table className="km-table fleet-table">
              <thead><tr><th scope="col">Vehicle</th><th scope="col">Suits</th><th scope="col">Best for</th></tr></thead>
              <tbody>
                {fleet.map((f) => (
                  <tr key={f.title}>
                    <th scope="row"><Link to={servicePath(f.service)}>{f.title}</Link></th>
                    <td>{fit[f.title].group}</td>
                    <td>{fit[f.title].best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand title="Need help choosing a vehicle?" text="Tell us how many people are travelling and where to." subject="choosing a vehicle" />
    </main>
  );
}
