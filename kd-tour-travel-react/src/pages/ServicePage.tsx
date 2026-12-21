import { Link, Navigate, useParams } from 'react-router-dom';
import { Check, MapPin, MessageCircle, Phone } from 'lucide-react';
import { bySlug, packageDetails, servicePages, servicePath, packagePath, type ServicePageData } from '../data/pages';
import { enquire, newTab, photo, TEL_MAIN } from '../data/site';
import { placeBy } from '../data/places';
import Photo from '../components/common/Photo';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Vehicle from '../components/common/Vehicle';
import CtaBand from '../components/common/CtaBand';
import Faq from '../components/common/Faq';
import { fleet } from '../components/home/Fleet';
import PlacesStrip from '../components/common/PlacesStrip';
import RannUtsavPackage from './RannUtsavPackage';
import KutchTourPackage from './KutchTourPackage';
import GujaratTourPackage from './GujaratTourPackage';

export default function ServicePage() {
  const page = bySlug(useParams().slug);
  return page ? <DetailView page={page} /> : <Navigate to="/services" replace />;
}

export function PackageDetail() {
  const page = packageDetails.find((p) => p.slug === useParams().slug);
  return page ? <DetailView page={page} pkg /> : <Navigate to="/tour-packages" replace />;
}


function DetailView({ page, pkg }: { page: ServicePageData; pkg?: boolean }) {
  usePageMeta(
    page ? (page.slug === 'nepal-yatra' ? 'Nepal Yatra Tour Packages | KD Tours & Travels' : `${page.title} in Kutch | KD Tours & Travels`) : 'KD Tours & Travels',
    page ? `${page.intro} Enquire with KD Tours & Travels, Meghpar – Kutch.` : '',
  );
  const others = pkg ? packageDetails.filter((p) => p.slug !== page.slug) : servicePages.filter((p) => p.slug !== page.slug).slice(0, 4);
  const pathFor = (o: ServicePageData) => (pkg ? packagePath(o.slug) : servicePath(o.title));
  return (
    <main id="main" className="service-detail-page">
      <PageHero title={page.title} lead={page.headline} bg={page.bg} trail={[pkg ? { label: 'Tour Packages', to: '/tour-packages' } : { label: 'Services', to: '/services' }, { label: page.title }]} />
      {!pkg && (page.slug === 'car-rental' || page.slug === 'one-way-taxi') && (
        <section className="section service-fleet-section" aria-labelledby="service-fleet-title">
          <div className="container">
            <header className="head">
              <span className="service-detail-eyebrow">{page.slug === 'one-way-taxi' ? 'ONE-WAY TRAVEL OPTIONS' : 'AVAILABLE CAR OPTIONS'}</span>
              <h2 id="service-fleet-title">{page.slug === 'one-way-taxi' ? 'Choose a car for your one-way journey.' : 'Explore our car rental fleet.'}</h2>
              <p>{page.slug === 'one-way-taxi' ? 'Select a suitable car category for your pickup and drop route. Final vehicle availability is confirmed when you enquire.' : 'Browse the car options for local sightseeing, transfers and outstation journeys. Ask us to confirm the vehicle for your dates.'}</p>
            </header>
            <div className="fleet-premium-grid service-fleet-grid">
              {fleet.filter((vehicle) => ['Swift', 'Ertiga', 'Innova', 'SUVs'].includes(vehicle.title)).map((vehicle, index) => (
                <article className="fleet-premium-card" key={vehicle.title}>
                  <div className="fleet-premium-visual service-fleet-visual">
                    <span className="fleet-vehicle-number">KD CARS <b>{String(index + 1).padStart(2, '0')}</b></span>
                    <Vehicle kind={vehicle.art} label={vehicle.title} />
                    <span className="fleet-visual-category">{vehicle.title === 'Swift' ? 'Sedan' : vehicle.title === 'SUVs' ? 'SUV' : 'Family car'}</span>
                  </div>
                  <div className="fleet-premium-body">
                    <div className="fleet-card-title"><span>{page.slug === 'one-way-taxi' ? 'ONE-WAY TAXI' : 'CAR RENTAL'}</span><h3>{vehicle.title}</h3></div>
                    <p className="fleet-card-description">{vehicle.points.join(' · ')}</p>
                    <div className="fleet-card-actions"><a className="fleet-enquire-link" href={enquire(page.title + ': ' + vehicle.title)} {...newTab}><MessageCircle size={15} /> Enquire about this car</a></div>
                  </div>
                </article>
              ))}
            </div>
            <p className="fleet-disclaimer">Vehicle images are representative. Model, seating, luggage space, availability and final fare are confirmed directly with our team.</p>
          </div>
        </section>
      )}
      {pkg && page.slug === 'kutch-rann-utsav-package' ? <RannUtsavPackage /> : pkg && page.slug === 'kutch-tour-package' ? <KutchTourPackage /> : pkg && page.slug === 'gujarat-tour-package' ? <GujaratTourPackage /> : <>
      <section className="section">
        <div className="container detail">
          <div className="detail-copy service-detail-copy">
            <span className="service-detail-eyebrow">KD TOURS &amp; TRAVELS <i /> YOUR JOURNEY, WELL PLANNED</span>
            <h2>Travel that fits <em>your plans.</em></h2>
            <p className="lead service-detail-lead">{page.intro}</p>
            <div className="service-detail-promises" aria-label="Our service approach">
              <span>Personal assistance</span><span>Thoughtful planning</span><span>Direct confirmation</span>
            </div>
            <h3>Who this is ideal for</h3>
            <ul className="ticks">{page.goodFor.map((g) => <li key={g}><Check size={18} aria-hidden="true" />{g}</li>)}</ul>
            <h3>Tell us</h3>
            <ul className="ticks">{page.share.map((g) => <li key={g}><Check size={18} aria-hidden="true" />{g}</li>)}</ul>
            {page.note && <p className="note-box">{page.note}</p>}
            <div className="cta-actions">
              <a className="btn btn-green" href={enquire(page.title)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Enquire on WhatsApp</a>
              <a className="btn" href={TEL_MAIN}><Phone size={17} aria-hidden="true" /> Call Now</a>
            </div>
          </div>
          <aside className="detail-side service-detail-side" aria-label="Service enquiry">
            <div className="service-detail-side-heading"><span>YOUR NEXT JOURNEY</span><h3>Let’s plan it together.</h3><p>Share a few details and our team can help with the next step.</p></div>
            <div className="stage">{page.slug === 'nepal-yatra' ? <img className="service-minibus-photo" src="/minibus-kd.png" alt="KD Tours mini bus for Nepal Yatra group travel" loading="lazy" /> : <Vehicle kind={page.art} label={page.title} />}</div>
            <p className="note">Images are representative. Availability is confirmed at enquiry.</p>
          </aside>
        </div>
      </section>
      {page.slug !== 'self-drive-car' && page.slug !== 'one-way-taxi' && (page.gallery || page.highlights || page.places) && (
        <section className="section tinted" aria-label={`${page.title} highlights`}>
          <div className="container">
            {page.highlights && (
              <div className="hl">
                <h2>{page.highlights.title}</h2>
                <ul className="ticks two">{page.highlights.items.map((i) => <li key={i}><Check size={18} aria-hidden="true" />{i}</li>)}</ul>
              </div>
            )}
            {page.gallery && (
              <ul className="gal">
                {page.gallery.map((g) => { const ph = g.file.startsWith('/') || g.file.startsWith('http') ? { src: g.file, credit: '' } : photo(g.file, 900); return (
                  <li key={g.file}><figure><Photo src={ph.src} alt={g.alt} /></figure></li>
                ); })}
              </ul>
            )}
            {page.places && (
              <div className="hl">
                <h3>Place guides: how to reach, map and 3D view</h3>
                <div className="more left">
                  {page.places.map((id) => { const pl = placeBy(id); return pl ? <Link className="more-link" key={id} to={`/destinations#${id}`}><MapPin size={15} aria-hidden="true" /> {pl.title.split(',')[0]}</Link> : null; })}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
      <section className="section">
        <div className="container">
          <header className="head"><h2>How booking works</h2></header>
          <ol className="steps">
            <li><h3>Contact us</h3><p>Call or message on WhatsApp with your route and dates.</p></li>
            <li><h3>Share the details</h3><p>Tell us the group size and anything special you need.</p></li>
            <li><h3>Get a confirmation</h3><p>We confirm the vehicle and the trip details with you directly.</p></li>
          </ol>
        </div>
      </section>
      <PlacesStrip />
      <Faq />
      <section className="section">
        <div className="container">
          <header className="head"><h2>{pkg ? 'Other packages' : 'Other services'}</h2></header>
          <div className="more">
            {others.map((o) => <Link className="more-link" key={o.slug} to={pathFor(o)}>{o.title}</Link>)}
            <Link className="more-link" to={pkg ? '/tour-packages' : '/services'}>{pkg ? 'All packages' : 'All services'}</Link>
          </div>
        </div>
      </section>
      {page.slug !== 'kutch-tour-package' && <CtaBand />}
      </>}
    </main>
  );
}
