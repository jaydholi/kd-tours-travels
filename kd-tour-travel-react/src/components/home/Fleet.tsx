import { enquire, newTab, type VehicleKind } from '../../data/site';
import VehicleArt from '../common/VehicleArt';

const fleet: { title: string; art: VehicleKind; text: string }[] = [
  { title: 'Cars', art: 'sedan', text: 'For city rides, transfers and outstation trips.' },
  { title: 'SUVs', art: 'suv', text: 'For families and longer road journeys across Kutch.' },
  { title: 'Tempo Traveller', art: 'traveller', text: 'For friends and families travelling together in Kutch.' },
  { title: 'Force Urbania', art: 'urbania', text: 'Force Urbania rental for premium group travel in Gujarat.' },
  { title: 'Mini Bus', art: 'bus', text: 'For larger groups, events and group tours.' },
];

export default function Fleet() {
  return (
    <section className="section fleet" id="fleet" aria-labelledby="fleet-title">
      <div className="container">
        <header className="section-head">
          <h2 id="fleet-title">Our Fleet</h2>
          <p>Tell us your group size and route, and we will confirm which vehicle suits the trip.</p>
        </header>
        <ul className="fleet-list">
          {fleet.map((v) => (
            <li key={v.title}>
              <div className="stage"><VehicleArt kind={v.art} label={v.title} /></div>
              <div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
              <a className="btn btn-line" href={enquire(`the ${v.title} option`)} aria-label={`Enquire about ${v.title}`} {...newTab}>
                Enquire
              </a>
            </li>
          ))}
        </ul>
        <p className="note">Illustrations are indicative. Vehicle availability and specifications are confirmed at enquiry.</p>
      </div>
    </section>
  );
}
