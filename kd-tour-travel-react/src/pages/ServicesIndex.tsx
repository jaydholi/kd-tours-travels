import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Compass, MapPinned, MessageCircle, Mountain, Search, ShieldCheck, Sparkles, UsersRound, X } from 'lucide-react';
import { servicePages, servicePath } from '../data/pages';
import { enquire, newTab } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Vehicle from '../components/common/Vehicle';
import Faq from '../components/common/Faq';

const filters = ['All services', 'Vehicle & transfers', 'Tours & experiences', 'Pilgrimage & groups'] as const;

const serviceImages: Record<string, { src: string; alt: string }> = {
  'car-rental': { src: '/swift-kd.png', alt: 'KD Tours car rental sedan' },
  'self-drive-car': { src: '/innova-kd.png', alt: 'Car for self-drive and road trips' },
  'tempo-traveller': { src: '/tempo-traveller-kd.png', alt: 'Tempo Traveller for group journeys' },
  'force-urbania': { src: '/urbania-kd.png', alt: 'Force Urbania premium group vehicle' },
  'mini-bus': { src: '/minibus-kd.png', alt: 'Mini bus for group transport' },
  'one-way-taxi': { src: '/swift-kd.png', alt: 'KD Tours one-way taxi sedan' },
  'kutch-tour-package': { src: '/WHITE-RANN.png', alt: 'White Rann salt desert in Kutch' },
  'rann-utsav-booking': { src: '/RANN.jfif', alt: 'Great Rann of Kutch during festival season' },
  'chhapaiya-yatra': { src: '/CHAPPIYA.png', alt: 'Chhapaiya Dham temple' },
  'chardham-yatra': { src: '/BADRINATH.png', alt: 'Badrinath temple in the Himalayas' },
  'group-booking': { src: '/tempo-traveller-kd.png', alt: 'Group travel vehicle' },
};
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
      <PageHero title="A better way to get there." lead="From a local ride around Bhuj to a thoughtfully planned Kutch escape or group yatra, find the service that fits your journey." bg="/WHITE-RANN.png" trail={[{ label: 'Services' }]} />

      <section className="services-trustbar" aria-label="KD Tours and Travels service highlights">
        <div className="container services-trustbar-inner">
          <div><span><MapPinned size={18} /></span><p><strong>Rooted in Kutch</strong><small>Local knowledge, thoughtful routes</small></p></div>
          <div><span><UsersRound size={18} /></span><p><strong>For every kind of group</strong><small>Solo travellers, families and groups</small></p></div>
          <div><span><ShieldCheck size={18} /></span><p><strong>Personal assistance</strong><small>Talk through your plans with our team</small></p></div>
        </div>
      </section>

      <section className="section services-directory-intro" aria-labelledby="services-directory-title">
        <div className="container">
          <div className="services-directory-heading">
            <div>
              <span className="services-directory-kicker"><Sparkles size={14} aria-hidden="true" /> THE KD TRAVEL COLLECTION</span>
              <h2 id="services-directory-title">One team. Twelve ways to travel.</h2>
              <p>Choose a vehicle, discover Kutch or organise a pilgrimage. Every service starts with your plans — tell us where you want to go, who is travelling and what matters most.</p>
            </div>
            <div className="services-promise">
              <span><Compass size={18} aria-hidden="true" /></span>
              <strong>Your journey, thoughtfully planned.</strong>
              <small>Not sure which option is right? Share a few details and we’ll help you find a practical next step.</small>
              <Link to="/contact">Talk to our team <ArrowRight size={15} /></Link>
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
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search vehicles, tours or destinations" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={16} /></button>}
            </label>
          </div>

          <div className="services-results-line" aria-live="polite">
            <span><strong>{visibleServices.length.toString().padStart(2, '0')}</strong> services <i>—</i> find the right fit for your plans</span>
            {(activeFilter !== 'All services' || query) && <button type="button" onClick={() => { setActiveFilter('All services'); setQuery(''); }}>Reset view <X size={14} /></button>}
          </div>

          {visibleServices.length > 0 ? (
            <div className="services-directory-grid">
              {visibleServices.map((service) => {
                const index = servicePages.findIndex((item) => item.slug === service.slug);
                return (
                  <article className="services-directory-card" key={service.slug}>
                    <Link className="services-card-visual" to={servicePath(service.title)} aria-label={`View ${service.title} details`}>
                      <span className="services-card-index">KD JOURNEYS <b>{String(index + 1).padStart(2, '0')}</b></span>
                      {serviceImages[service.slug] ? <img className={`services-card-photo ${['car-rental', 'self-drive-car', 'tempo-traveller', 'force-urbania', 'mini-bus', 'one-way-taxi', 'group-booking'].includes(service.slug) ? 'is-vehicle-photo' : 'is-destination-photo'}`} src={serviceImages[service.slug].src} alt={serviceImages[service.slug].alt} loading="lazy" /> : service.slug === 'nepal-yatra' ? <div className="services-card-placeholder services-nepal-placeholder"><Mountain size={54} strokeWidth={1.15}/><span>NEPAL YATRA</span><small>Kathmandu · Himalayan pilgrimage</small></div> : <Vehicle kind={service.art} label={service.title} />}
                      <span className="services-card-visual-caption">{categoryFor(service.title)}</span>
                      <span className="services-card-visual-arrow"><ArrowUpRight size={19} /></span>
                    </Link>
                    <div className="services-card-content">
                      <h3><Link to={servicePath(service.title)}>{service.title}</Link></h3>
                      <p>{service.intro}</p>
                      <div className="services-card-tags">
                        {service.goodFor.slice(0, 2).map((item) => <span key={item}>{item}</span>)}
                      </div>
                      <div className="services-card-actions">
                        <Link className="services-details-link" to={servicePath(service.title)}>Discover service <ArrowRight size={16} /></Link>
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
            <span><CheckCircle2 size={17} /> Explore all {servicePages.length} travel services</span>
            <Link to="/contact">Need help choosing? Talk to us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
      <Faq />
    </main>
  );
}
