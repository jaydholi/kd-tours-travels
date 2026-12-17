import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { enquire, newTab } from '../../data/site';

const special: string[] = ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Mumbai'];
const local: string[] = ['Mandvi', 'White Rann, Dhordo', 'Kala Dungar'];

const points = [
  'A single-direction trip, with no return plan needed',
  'Pickup from your home, hotel, airport or station',
  'A vehicle that suits your group size',
  'Every route also works in reverse',
];

/** One way cab booking with example routes. Rates are quoted per enquiry, never shown as fixed prices. */
export default function OneWayRoutes() {
  return (
    <section className="section oneway" id="one-way-taxi" aria-labelledby="oneway-title">
      <div className="container oneway-grid">
        <div className="oneway-copy">
          <h2 id="oneway-title">One Way Cab Booking</h2>
          <p className="lead">Book a taxi for one direction between the places you choose in Bhuj, Kutch and Gujarat. Share your route, date and group size, and we confirm the vehicle and the fare with you.</p>
          <ul className="ticks">{points.map((p) => <li key={p}><Check size={18} aria-hidden="true" />{p}</li>)}</ul>
          <div className="row">
            <a className="btn btn-green" href={enquire('a one way cab')} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Get a Fare Quote</a>
            <Link className="btn btn-ink" to="/services/one-way-taxi">View Service</Link>
          </div>
        </div>
        <div className="oneway-routes">
          <h3>Special one way routes</h3>
          <ul className="oneway-list">
            {special.map((b) => (
              <li key={b} className="oneway-card is-special">
                <a href={enquire(`a one way cab from Bhuj to ${b}`)} {...newTab} aria-label={`Book a one way cab from Bhuj to ${b}`}>
                  <span className="oneway-from">Bhuj</span>
                  <span className="oneway-line" aria-hidden="true"><ArrowRight size={18} /></span>
                  <span className="oneway-to">{b}</span>
                </a>
              </li>
            ))}
            <li className="oneway-card is-other">
              <a href={enquire('a one way cab on another route')} {...newTab}>
                <span className="oneway-to">Another route? Ask us</span>
                <span className="oneway-line" aria-hidden="true"><MessageCircle size={16} /></span>
              </a>
            </li>
          </ul>
          <h3 className="oneway-sub">Around Kutch</h3>
          <ul className="oneway-chips">
            {local.map((b) => <li key={b}><a href={enquire(`a one way cab from Bhuj to ${b}`)} {...newTab}>Bhuj <ArrowRight size={14} aria-hidden="true" /> {b}</a></li>)}
          </ul>
          <p className="note left">Fares are confirmed at enquiry and every route also works in reverse.</p>
        </div>
      </div>
    </section>
  );
}
