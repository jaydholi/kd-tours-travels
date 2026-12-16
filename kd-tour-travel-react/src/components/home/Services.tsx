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
          <p>Choose car rental, self drive, taxi or a group vehicle for a comfortable, safe and reliable trip in Kutch and Gujarat.</p>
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
