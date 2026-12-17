import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Compass, MessageCircle, Sparkles } from 'lucide-react';
import { servicePages, servicePath } from '../data/pages';
import { enquire, newTab } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Vehicle from '../components/common/Vehicle';
import Faq from '../components/common/Faq';
import Contact from '../components/home/Contact';

export default function ServicesIndex() {
  usePageMeta('Travel Services | KD Tours & Travels, Meghpar – Kutch', 'Explore all 12 KD Tours & Travels services: car rental, self drive, Tempo Traveller, Force Urbania, mini bus, one way taxi, Kutch tours, Rann Utsav, yatras and group booking.');
  return (
    <main id="main" className="services-directory">
      <PageHero title="The right service for every journey." lead="From a comfortable local ride to a multi-day tour or group yatra, find the travel service that fits your plans." bg="White Rann Longview.jpg" trail={[{ label: 'Services' }]} />

      <section className="section services-directory-intro" aria-labelledby="services-directory-title">
        <div className="container">
          <div className="services-directory-heading">
            <div><span className="services-directory-kicker"><Sparkles size={14} /> THE KD TRAVEL COLLECTION</span><h2 id="services-directory-title">One team. Twelve ways to travel.</h2><p>Explore every service available through KD Tours &amp; Travels. Open a service to see what it includes, or message us directly to discuss your trip.</p></div>
            <div className="services-promise"><span><Compass size={18} /></span><strong>Travel, made simpler.</strong><small>Local assistance from enquiry to planning.</small></div>
          </div>

          <div className="services-directory-grid">
            {servicePages.map((service, index) => (
              <article className="services-directory-card" key={service.slug}>
                <Link className="services-card-visual" to={servicePath(service.title)} aria-label={`View ${service.title} details`}>
                  <span className="services-card-index">SERVICE / {String(index + 1).padStart(2, '0')}</span>
                  <Vehicle kind={service.art} label={service.title} />
                  <span className="services-card-visual-arrow"><ArrowUpRight size={19} /></span>
                </Link>
                <div className="services-card-content">
                  <span className="services-card-category">{index < 6 ? 'VEHICLE & TRANSFERS' : index < 8 ? 'TOURS & EXPERIENCES' : 'PILGRIMAGE & GROUPS'}</span>
                  <h3><Link to={servicePath(service.title)}>{service.title}</Link></h3>
                  <p>{service.intro}</p>
                  <div className="services-card-actions">
                    <Link className="services-details-link" to={servicePath(service.title)}>Explore service <ArrowRight size={16} /></Link>
                    <a className="services-enquire-link" href={enquire(service.title)} {...newTab} aria-label={`Enquire about ${service.title} on WhatsApp`}><MessageCircle size={16} /> Enquire</a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="services-directory-foot"><span><CheckCircle2 size={17} /> All 12 services are listed above</span><Link to="/contact">Not sure what you need? Talk to us <ArrowRight size={16} /></Link></div>
        </div>
      </section>
      <Faq />
      <Contact />
    </main>
  );
}
