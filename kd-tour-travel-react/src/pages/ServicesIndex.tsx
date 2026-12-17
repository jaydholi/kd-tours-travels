import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Compass, MessageCircle, Search, Sparkles, X } from 'lucide-react';
import { servicePages, servicePath } from '../data/pages';
import { enquire, newTab } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Vehicle from '../components/common/Vehicle';
import Faq from '../components/common/Faq';
import Contact from '../components/home/Contact';

const filters = ['All services', 'Vehicle & transfers', 'Tours & experiences', 'Pilgrimage & groups'] as const;
type ServiceFilter = typeof filters[number];

function categoryFor(title: string): Exclude<ServiceFilter, 'All services'> {
  if (['Car Rental', 'Self Drive Car', 'Tempo Traveller', 'Force Urbania', 'Mini Bus', 'One Way Taxi'].includes(title)) return 'Vehicle & transfers';
  if (['Kutch Tour Package', 'Rann Utsav Booking'].includes(title)) return 'Tours & experiences';
  return 'Pilgrimage & groups';
}

export default function ServicesIndex() {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('All services');
  const [query, setQuery] = useState('');
  usePageMeta('Travel Services | KD Tours & Travels, Meghpar – Kutch', 'Explore all 12 KD Tours & Travels services: car rental, self drive, Tempo Traveller, Force Urbania, mini bus, one way taxi, Kutch tours, Rann Utsav, yatras and group booking.');

  const visibleServices = useMemo(() => {
    const term = query.trim().toLowerCase();
    return servicePages.filter((service) => {
      const matchesCategory = activeFilter === 'All services' || categoryFor(service.title) === activeFilter;
      const matchesSearch = !term || [service.title, service.intro, ...service.goodFor].join(' ').toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, query]);

  return (
    <main id="main" className="services-directory">
      <PageHero title="The right service for every journey." lead="From a comfortable local ride to a multi-day tour or group yatra, find the travel service that fits your plans." bg="White Rann Longview.jpg" trail={[{ label: 'Services' }]} />

      <section className="section services-directory-intro" aria-labelledby="services-directory-title">
        <div className="container">
          <div className="services-directory-heading">
            <div>
              <span className="services-directory-kicker"><Sparkles size={14} aria-hidden="true" /> THE KD TRAVEL COLLECTION</span>
              <h2 id="services-directory-title">Every journey has its way.</h2>
              <p>Choose a vehicle, plan a Kutch experience or organise a pilgrimage. Explore the services below and open any card for details tailored to that journey.</p>
            </div>
            <div className="services-promise">
              <span><Compass size={18} aria-hidden="true" /></span>
              <strong>Local help. Clear planning.</strong>
              <small>Tell us where you want to go and who is travelling. We’ll help you work out the next step.</small>
            </div>
          </div>

          <div className="services-directory-tools">
            <div className="services-filter-list" role="group" aria-label="Filter services">
              {filters.map((filter) => (
                <button key={filter} type="button" className={activeFilter === filter ? 'services-filter is-active' : 'services-filter'} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
                  {filter}
                  {filter === 'All services' && <span>{servicePages.length}</span>}
                </button>
              ))}
            </div>
            <label className="services-search">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Search services</span>
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by service or trip type" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={16} /></button>}
            </label>
          </div>

          <div className="services-results-line" aria-live="polite">
            <span><strong>{visibleServices.length}</strong> {visibleServices.length === 1 ? 'service' : 'services'} to explore</span>
            {(activeFilter !== 'All services' || query) && <button type="button" onClick={() => { setActiveFilter('All services'); setQuery(''); }}>Clear filters <X size={14} /></button>}
          </div>

          {visibleServices.length > 0 ? (
            <div className="services-directory-grid">
              {visibleServices.map((service) => {
                const index = servicePages.findIndex((item) => item.slug === service.slug);
                return (
                  <article className="services-directory-card" key={service.slug}>
                    <Link className="services-card-visual" to={servicePath(service.title)} aria-label={`View ${service.title} details`}>
                      <span className="services-card-index">SERVICE / {String(index + 1).padStart(2, '0')}</span>
                      <Vehicle kind={service.art} label={service.title} />
                      <span className="services-card-visual-arrow"><ArrowUpRight size={19} /></span>
                    </Link>
                    <div className="services-card-content">
                      <span className="services-card-category">{categoryFor(service.title)}</span>
                      <h3><Link to={servicePath(service.title)}>{service.title}</Link></h3>
                      <p>{service.intro}</p>
                      <div className="services-card-actions">
                        <Link className="services-details-link" to={servicePath(service.title)}>Explore service <ArrowRight size={16} /></Link>
                        <a className="services-enquire-link" href={enquire(service.title)} {...newTab} aria-label={`Enquire about ${service.title} on WhatsApp`}><MessageCircle size={16} /> Enquire</a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="services-empty">
              <span><Search size={22} /></span>
              <h3>No matching services found</h3>
              <p>Try another search, or clear the filters to see all our travel services.</p>
              <button type="button" className="btn" onClick={() => { setActiveFilter('All services'); setQuery(''); }}>Show all services</button>
            </div>
          )}

          <div className="services-directory-foot">
            <span><CheckCircle2 size={17} /> All 12 travel services, in one place</span>
            <Link to="/contact">Need help choosing? Talk to us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
      <Faq />
      <Contact />
    </main>
  );
}
