import { Link } from 'react-router-dom';
import { Check, MapPin } from 'lucide-react';
import { services } from '../../data/site';
import { servicePath } from '../../data/pages';

const landmarks = [
  'Great Rann of Kutch and the White Desert',
  'Kala Dungar, the Black Hill with a view over the Rann',
  'Bhuj with Aina Mahal and Prag Mahal palaces',
  'Mandvi beach and Vijay Vilas Palace',
  'Villages and crafts of Kutch',
];

/** Two checklists: what to see and what we arrange. */
export default function KutchGuide() {
  return (
    <section className="section tinted" aria-labelledby="guide-title">
      <div className="container guide">
        <div>
          <h2 id="guide-title">What to see in Kutch</h2>
          <p className="lead">Kutch mixes salt desert, hills, coast, palaces and village crafts. Most trips start from Bhuj.</p>
          <ul className="ticks">{landmarks.map((l) => <li key={l}><MapPin size={18} aria-hidden="true" />{l}</li>)}</ul>
          <Link className="btn btn-ink" to="/destinations">See All Places</Link>
        </div>
        <div>
          <h2>What we arrange</h2>
          <p className="lead">One team for the vehicle, the route and the plan.</p>
          <ul className="ticks">{services.map((s) => <li key={s.title}><Check size={18} aria-hidden="true" /><Link to={servicePath(s.title)}>{s.title}</Link></li>)}</ul>
          <Link className="btn" to="/contact">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
