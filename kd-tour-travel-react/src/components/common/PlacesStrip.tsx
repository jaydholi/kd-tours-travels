import { Link, useLocation } from 'react-router-dom';
import { destinations, nepalDestinations } from '../../data/site';
import Photo from './Photo';

/** Continuously moving destination marquee; duplicate set makes the loop seamless. */
export default function PlacesStrip() {
  const isNepalYatra = useLocation().pathname.replace(/\\/$/, '') === '/services/nepal-yatra';
  const places = isNepalYatra ? nepalDestinations : destinations;
  return (
    <section className="section places-strip-section" aria-labelledby="places-title">
      <div className="container">
        <header className="head places-strip-heading">
          <h2 id="places-title">Places to combine with your trip</h2>
          <p>Add a stop on the way. Tell us which places you would like to see.</p>
        </header>
      </div>
      <div className="places-marquee" aria-label={isNepalYatra ? "Nepal destinations" : "Kutch destinations"}>
        <ul className="strip places-strip-track" aria-label={isNepalYatra ? "Nepal places moving from right to left" : "Kutch places moving from right to left"}>
          {[...places, ...places].map((d, index) => (
            <li key={`${d.title}-${index}`} aria-hidden={index >= places.length}>
              <Link to="/destinations" tabIndex={index >= destinations.length ? -1 : 0}>
                <div className="strip-photo"><Photo src={d.src} alt={index >= destinations.length ? '' : d.alt} /></div>
                <h3>{d.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
