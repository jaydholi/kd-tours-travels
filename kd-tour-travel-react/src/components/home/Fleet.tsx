import { Check } from 'lucide-react';
import { enquire, newTab, type VehicleKind } from '../../data/site';
import Vehicle from '../common/Vehicle';
import SectionHead from '../common/SectionHead';

const fleet: { title: string; art: VehicleKind; points: string[] }[] = [
  { title: 'Cars', art: 'sedan', points: ['City rides', 'Airport and station transfers', 'Outstation trips'] },
  { title: 'SUVs', art: 'suv', points: ['Family travel', 'Longer road journeys', 'Kutch sightseeing'] },
  { title: 'Tempo Traveller', art: 'traveller', points: ['Friends and families', 'Excursions', 'Kutch group tours'] },
  { title: 'Force Urbania', art: 'urbania', points: ['Premium group travel', 'Weddings and functions', 'Gujarat road journeys'] },
  { title: 'Mini Bus', art: 'bus', points: ['Larger groups', 'Events', 'Group tours'] },
];

export default function Fleet() {
  return (
    <section className="section" id="fleet" aria-labelledby="fleet-title">
      <div className="container">
        <SectionHead id="fleet-title" title="Choose a Vehicle That Fits" accent="Your Journey" text="Tell us your group size and route, and we will confirm which vehicle suits the trip." />
        <div className="fleet">
          {fleet.map((v) => (
            <article className="card vehicle" key={v.title}>
              <div className="stage"><Vehicle kind={v.art} label={v.title} /></div>
              <div className="vehicle-body">
                <h3>{v.title}</h3>
                <ul>
                  {v.points.map((p) => <li key={p}><Check size={16} aria-hidden="true" />{p}</li>)}
                </ul>
                <a className="btn btn-orange" href={enquire(`the ${v.title} option`)} aria-label={`Book ${v.title} on WhatsApp`} {...newTab}>Book Now</a>
              </div>
            </article>
          ))}
        </div>
        <p className="note">Vehicle availability and specifications are confirmed at enquiry.</p>
      </div>
    </section>
  );
}
