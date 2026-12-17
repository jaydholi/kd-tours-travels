import { MessageCircle, Users } from 'lucide-react';
import { enquire, newTab } from '../../data/site';
import { oneWayCars } from '../../data/oneway';
import Vehicle from './Vehicle';
import VehicleArt from './VehicleArt';

/** Cars available for one way trips. Photos only where a verified one exists. */
export default function OneWayCars() {
  return (
    <section className="section" id="one-way-cars" aria-labelledby="cars-title">
      <div className="container">
        <header className="head">
          <h2 id="cars-title">Cars for your one way trip</h2>
          <p>Choose the car that fits your group. Seating is typical for each model and the vehicle is confirmed at enquiry.</p>
        </header>
        <ul className="car-grid">
          {oneWayCars.map((c) => (
            <li className="car-card" key={c.name}>
              <div className="stage">
                {c.photo ? <Vehicle kind={c.kind} label={c.name} /> : <VehicleArt kind={c.kind} label={`${c.name} (illustration)`} />}
              </div>
              <div className="car-body">
                <h3>{c.name}</h3>
                <p className="car-seats"><Users size={16} aria-hidden="true" /> {c.seats}</p>
                <p className="car-fit">{c.fit}</p>
                <ul className="car-points">{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <a className="btn btn-green" href={enquire(`a one way cab in a ${c.name}`)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Ask for {c.name}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
