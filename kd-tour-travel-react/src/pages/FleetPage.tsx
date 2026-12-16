import { Check, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicePath } from '../data/pages';
import { enquire, newTab } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Vehicle from '../components/common/Vehicle';
import CtaBand from '../components/common/CtaBand';
import { fleet } from '../components/home/Fleet';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Contact from '../components/home/Contact';

export default function FleetPage() {
  usePageMeta('Our Fleet | KD Tours & Travels', 'Cars, SUVs, Tempo Traveller, Force Urbania and mini bus options for travel in Kutch and Gujarat.');
  return (
    <main id="main">
      <PageHero title="Our Fleet" lead="Tell us your group size and route, and we will confirm which vehicle suits the trip." bg="Mandvi Beach.jpg" trail={[{ label: 'Fleet' }]} />
      <section className="section">
        <div className="container places">
          {fleet.map((f, i) => (
            <article className={i % 2 ? 'place flip' : 'place'} key={f.title}>
              <div className="place-photo stage"><Vehicle kind={f.art} label={f.title} /></div>
              <div className="place-copy">
                <h2>{f.title}</h2>
                <ul className="ticks">{f.points.map((p) => <li key={p}><Check size={18} aria-hidden="true" />{p}</li>)}</ul>
                <div className="row">
                  <a className="btn btn-green" href={enquire(`the ${f.title} option`)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Book Now</a>
                  <Link className="btn btn-ink" to={servicePath(f.service)}>View Service</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="note">Photos are representative. Vehicle availability and specifications are confirmed at enquiry.</p>
      </section>
      <WhyChooseUs />
      <CtaBand title="Need help choosing a vehicle?" text="Tell us how many people are travelling and where to." subject="choosing a vehicle" />
      <Contact />
    </main>
  );
}
