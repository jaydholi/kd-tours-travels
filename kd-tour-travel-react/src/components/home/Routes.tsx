import { destinations, enquire, newTab, photo } from '../../data/site';
import Photo from '../common/Photo';
import SectionHead from '../common/SectionHead';

const by = (title: string) => destinations.find((d) => d.title === title)!;

const routes = [
  { to: 'Ahmedabad', text: 'One way or return, for work, family or a flight connection.', ...photo('View of Sabarmati Riverfront, Ahmedabad.jpg'), alt: 'Sabarmati Riverfront in Ahmedabad' },
  { ...by('White Desert'), to: 'White Rann', text: 'A trip out to the salt desert, including Rann Utsav travel.' },
  { ...by('Mandvi'), to: 'Mandvi', text: 'A day by the coast, with Vijay Vilas Palace on the way.' },
  { ...by('Kala Dungar'), to: 'Kala Dungar', text: 'Drive up the Black Hill for wide views over the Rann.' },
];

export default function Routes() {
  return (
    <section className="section tinted" id="routes" aria-labelledby="routes-title">
      <div className="container">
        <SectionHead id="routes-title" title="Bhuj to Kutch Taxi &" accent="Popular Routes" text="Tell us your pickup and drop. We will confirm the vehicle and fare on WhatsApp." />
        <div className="routes">
          {routes.map((r) => (
            <article className="card route" key={r.to}>
              <div className="route-photo">
                <Photo src={r.src} alt={r.alt} />
                <a className="credit" href={r.credit} {...newTab}>Photo: Wikimedia Commons</a>
              </div>
              <div className="route-body">
                <h3>Bhuj <span aria-hidden="true">→</span><span className="sr-only">to</span> {r.to}</h3>
                <p>{r.text}</p>
                <a className="btn btn-orange" href={enquire(`a taxi from Bhuj to ${r.to}`)} {...newTab}>Book This Route</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
