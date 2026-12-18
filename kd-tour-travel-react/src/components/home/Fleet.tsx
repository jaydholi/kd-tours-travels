import { Check } from 'lucide-react';
import { enquire, newTab, type VehicleKind } from '../../data/site';
import Vehicle from '../common/Vehicle';

export const fleet: { title: string; art: VehicleKind; service: string; points: string[] }[] = [
  { title: 'Swift', service: 'Car Rental', art: 'sedan', points: ['City rides', 'Airport and station transfers', 'Outstation trips'] },
  { title: 'Ertiga', service: 'Car Rental', art: 'ertiga', points: ['Family travel', 'Comfortable group rides', 'Outstation and Kutch trips'] },
  { title: 'Innova', service: 'Car Rental', art: 'innova', points: ['Spacious family journeys', 'Airport and station transfers', 'Long-distance travel'] },
  { title: 'Ertiga', service: 'Car Rental', art: 'ertiga', points: ['Family travel', 'Comfortable group rides', 'Outstation and Kutch trips'] },
  { title: 'SUVs', service: 'Car Rental', art: 'suv', points: ['Family travel', 'Longer road journeys', 'Kutch sightseeing'] },
  { title: 'Tempo Traveller', service: 'Tempo Traveller', art: 'traveller', points: ['Friends and families', 'Excursions', 'Kutch group tours'] },
  { title: 'Force Urbania', service: 'Force Urbania', art: 'urbania', points: ['Premium group travel', 'Functions and events', 'Gujarat road journeys'] },
  { title: 'Mini Bus', service: 'Mini Bus', art: 'bus', points: ['Larger groups', 'Events', 'Group tours'] },
];

export default function Fleet() {
  return (
    <section className="section tinted" id="fleet" aria-labelledby="fleet-title">
      <div className="container">
        <header className="head">
          <h2 id="fleet-title">Our Fleet</h2>
          <p>Tell us your group size and route, and we will confirm which vehicle suits the trip.</p>
        </header>
        <div className="fleet">
          {fleet.map((f) => (
            <article className="vehicle" key={f.title}>
              <div className="stage"><Vehicle kind={f.art} label={f.title} /></div>
              <div className="vehicle-body">
                <h3>{f.title}</h3>
                <ul>{f.points.map((p) => <li key={p}><Check size={16} aria-hidden="true" />{p}</li>)}</ul>
                <a className="btn" href={enquire(`the ${f.title} option`)} aria-label={`Book ${f.title} on WhatsApp`} {...newTab}>Book Now</a>
              </div>
            </article>
          ))}
        </div>
        <p className="note">Photos are representative. Vehicle availability and specifications are confirmed at enquiry.</p>
      </div>
    </section>
  );
}
