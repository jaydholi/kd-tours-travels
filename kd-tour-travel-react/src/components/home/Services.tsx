import { ArrowUpRight, Bus, BusFront, CalendarDays, Caravan, CarFront, Check, KeyRound, Map, Route, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicePath } from '../../data/pages';
import { enquire, newTab, services, type VehicleKind } from '../../data/site';

const icons: Record<VehicleKind, typeof CarFront> = {
  sedan: CarFront, suv: KeyRound, ertiga: CarFront, innova: CarFront, traveller: Caravan, urbania: BusFront, bus: Bus, taxi: Route, desert: Map, tent: CalendarDays, group: Users,
};

const benefits = ['Thoughtful trip planning', 'Options for every group size', 'Quick WhatsApp assistance'];

export default function Services() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="services-heading">
          <div className="services-heading-copy">
            <span className="services-eyebrow"><Sparkles size={14} aria-hidden="true" /> TRAVEL, MADE PERSONAL</span>
            <h2 id="services-title">The right way to <span>get there.</span></h2>
            <p>From a quick city transfer to a carefully planned Kutch escape, find the travel service that fits your journey.</p>
          </div>
          <Link className="services-all-link" to="/services">Explore all services <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </header>

        <div className="services-benefits" aria-label="Our service approach">
          {benefits.map((benefit) => <span key={benefit}><Check size={15} aria-hidden="true" />{benefit}</span>)}
        </div>

        <div className="services premium-services">
          {services.map((s, index) => {
            const Icon = icons[s.art];
            return (
              <article className="service premium-service" key={s.title}>
                <div className="premium-service-top">
                  <span className="premium-service-icon"><Icon size={28} strokeWidth={1.65} aria-hidden="true" /></span>
                  <span className="premium-service-number">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="premium-service-copy">
                  <h3><Link to={servicePath(s.title)}>{s.title}</Link></h3>
                  <p>{s.text}</p>
                </div>
                <div className="premium-service-actions">
                  <Link className="service-details-link" to={servicePath(s.title)}>Explore service <ArrowUpRight size={16} aria-hidden="true" /></Link>
                  <a className="service-book-link" href={enquire(s.title)} aria-label={`Enquire about ${s.title} on WhatsApp`} {...newTab}>Enquire</a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
