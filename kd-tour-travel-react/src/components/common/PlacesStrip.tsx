import { Link, useLocation } from 'react-router-dom';
import { destinations, nepalDestinations, chhapaiyaDestinations, chardhamDestinations } from '../../data/site';
import Photo from './Photo';

/** Continuously moving destination marquee; duplicate set makes the loop seamless. */
export default function PlacesStrip() {
  const path = useLocation().pathname.replace(/\/$/, '');
  const isNepalYatra = path === '/services/nepal-yatra';
  const isChhapaiyaYatra = path === '/services/chhapaiya-yatra';
  const isChardhamYatra = path === '/services/chardham-yatra';
  const places = isNepalYatra ? nepalDestinations : isChhapaiyaYatra ? chhapaiyaDestinations : isChardhamYatra ? chardhamDestinations : destinations;
  return (
    <section className="section places-strip-section" aria-labelledby="places-title">
      <div className="container">
        <header className="head places-strip-heading">
          <h2 id="places-title">Places to combine with your trip</h2>
          <p>Add a stop on the way. Tell us which places you would like to see.</p>
        </header>
      </div>
      <div className="places-marquee" aria-label={isNepalYatra ? "Nepal destinations" : isChhapaiyaYatra ? "Chhapaiya and Ayodhya pilgrimage places" : isChardhamYatra ? "Chardham Yatra destinations" : "Kutch destinations"}>
        <ul className="strip places-strip-track" aria-label={isNepalYatra ? "Nepal places moving from right to left" : isChhapaiyaYatra ? "Chhapaiya and Ayodhya places moving from right to left" : "Kutch places moving from right to left"}>
          {[...places, ...places].map((d, index) => (
            <li key={`${d.title}-${index}`} aria-hidden={index >= places.length}>
              <Link to="/destinations" tabIndex={index >= places.length ? -1 : 0}>
                <div className="strip-photo"><Photo src={d.src} alt={index >= places.length ? '' : d.alt} /></div>
                <h3>{d.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
