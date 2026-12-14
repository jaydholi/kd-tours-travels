import { services, enquire, newTab } from '../../data/site';
import VehicleArt from '../common/VehicleArt';

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head">
          <h2 id="services-title">Our Services</h2>
          <p>Car rental in Bhuj and Kutch, taxis, group vehicles and tour planning, all through one enquiry.</p>
        </header>
        <div className="service-grid">
          {services.map((s) => (
            <article className="service" key={s.title}>
              <div className="stage"><VehicleArt kind={s.art} label={s.title} /></div>
              <div className="service-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="btn btn-line" href={enquire(s.title)} aria-label={`Enquire on WhatsApp about ${s.title}`} {...newTab}>
                  Enquire on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
