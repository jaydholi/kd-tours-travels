import { Link } from 'react-router-dom';
import { destinations } from '../../data/site';
import Photo from './Photo';

/** Horizontal, swipeable row of places to combine with a trip. */
export default function PlacesStrip() {
  return (
    <section className="section places-strip-section" aria-labelledby="places-title">
      <div className="container">
        <header className="head places-strip-heading">
          <h2 id="places-title">Places to combine with your trip</h2>
          <p>Add a stop on the way. Tell us which places you would like to see.</p>
        </header>
      </div>
      <ul className="strip places-strip-track" tabIndex={0} aria-label="Kutch places, scroll sideways">
        {destinations.map((d) => (
          <li key={d.title}>
            <Link to="/destinations">
              <div className="strip-photo"><Photo src={d.src} alt={d.alt} /></div>
              <h3>{d.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
