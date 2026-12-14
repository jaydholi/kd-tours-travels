import { ArrowRight, BusFront, CalendarDays, CarFront, KeyRound, Map, Route, Users, Caravan, Bus } from 'lucide-react';
import { services, enquire, newTab, type VehicleKind } from '../../data/site';
import SectionHead from '../common/SectionHead';

const icons: Record<VehicleKind, typeof CarFront> = {
  sedan: CarFront, suv: KeyRound, traveller: Caravan, urbania: BusFront, bus: Bus, taxi: Route, desert: Map, tent: CalendarDays, group: Users,
};

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead id="services-title" title="Travel Services for" accent="Every Journey" text="Car rental and taxi service in Bhuj and Kutch, group vehicles, tour packages and Rann Utsav booking." />
        <div className="grid-3">
          {services.map((s) => {
            const Icon = icons[s.art];
            return (
              <article className="card service" key={s.title}>
                <span className="icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="more" href={enquire(s.title)} aria-label={`Enquire on WhatsApp about ${s.title}`} {...newTab}>
                  Enquire on WhatsApp <ArrowRight size={16} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
