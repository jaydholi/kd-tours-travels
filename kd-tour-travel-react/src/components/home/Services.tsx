import { Bus, BusFront, CalendarDays, Caravan, CarFront, KeyRound, Map, Route, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicePath } from '../../data/pages';
import { enquire, newTab, services, type VehicleKind } from '../../data/site';

const icons: Record<VehicleKind, typeof CarFront> = {
  sedan: CarFront, suv: KeyRound, traveller: Caravan, urbania: BusFront, bus: Bus, taxi: Route, desert: Map, tent: CalendarDays, group: Users,
};

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="head">
          <h2 id="services-title">Our Services</h2>
          <p>Greetings from KD Tours &amp; Travels. We are delighted to offer our services to make your trip memorable whenever you plan to travel in Bhuj, Kutch or Gujarat.</p>
        </header>
        <div className="services">
          {services.map((s) => {
            const Icon = icons[s.art];
            return (
              <article className="service" key={s.title}>
                <span className="service-icon"><Icon size={44} strokeWidth={1.4} aria-hidden="true" /></span>
                <h3><Link to={servicePath(s.title)}>{s.title}</Link></h3>
                <p>{s.text}</p>
                <a className="btn" href={enquire(s.title)} aria-label={`Book ${s.title} on WhatsApp`} {...newTab}>Book Now</a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
