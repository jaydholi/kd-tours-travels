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
import OneWayRoutes from '../components/home/OneWayRoutes';
import OneWayCars from '../components/common/OneWayCars';
import PlacesStrip from '../components/common/PlacesStrip';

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
    page ? `${page.title} in Kutch | KD Tours & Travels` : 'KD Tours & Travels',
    page ? `${page.intro} Enquire with KD Tours & Travels, Meghpar – Kutch.` : '',
  );
  const others = pkg ? packageDetails.filter((p) => p.slug !== page.slug) : servicePages.filter((p) => p.slug !== page.slug).slice(0, 4);
  const pathFor = (o: ServicePageData) => (pkg ? packagePath(o.slug) : servicePath(o.title));
  return (
    <main id="main" className="service-detail-page">
      <PageHero title={page.title} lead={page.headline} bg={page.bg} trail={[pkg ? { label: 'Tour Packages', to: '/tour-packages' } : { label: 'Services', to: '/services' }, { label: page.title }]} />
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
            <div className="stage"><Vehicle kind={page.art} label={page.title} /></div>
            <p className="note">Images are representative. Availability is confirmed at enquiry.</p>
          </aside>
        </div>
      </section>
      {page.slug === 'one-way-taxi' && (<><OneWayRoutes page /><OneWayCars /></>)}
      {page.slug === 'self-drive-car' && (
        <section className="section trip-stops" aria-labelledby="trip-stops-title">
          <div className="container">
            <header className="trip-stops-heading">
              <span>MAKE THE JOURNEY YOURS</span>
              <h2 id="trip-stops-title">Places to combine <em>with your trip</em></h2>
              <p>Add a stop on the way. Tell us which places you would like to see.</p>
            </header>
            <div className="trip-stops-track">
              {[
                { title: 'Great Rann of Kutch', alt: 'The salt flats of the Great Rann of Kutch', file: 'Rann of Kutch - White Desert.jpg', id: 'great-rann-of-kutch', note: 'Vast seasonal salt flats and unforgettable open horizons.' },
                { title: 'White Desert', alt: 'Long view across the White Rann of Kutch', file: 'White Rann Longview.jpg', id: 'white-desert', note: 'A wide, open landscape made for a memorable stop.' },
                { title: 'Bhuj', alt: 'Prag Mahal palace in Bhuj', file: 'Prag Mahal Palace Bhuj.jpg', id: 'bhuj', note: 'Explore the heritage and character of Kutch’s main city.' },
                { title: 'Mandvi', alt: 'Mandvi beach on the coast of Kutch', file: 'Mandvi Beach.jpg', id: 'mandvi', note: 'Take in the coast, beach and sea breeze.' },
                { title: 'Kala Dungar', alt: 'View of the Rann of Kutch from Kala Dungar', file: 'Rann of Kutch from Kala Dungar.jpg', id: 'kala-dungar', note: 'Pause for sweeping views across the Great Rann.' },
                { title: 'Aina Mahal', alt: 'Aina Mahal in Bhuj', file: 'Aina Mahal 01.jpg', id: 'aina-mahal', note: 'Discover the palace of mirrors and Bhuj craftsmanship.' },
              ].map((stop, index) => {
                const ph = photo(stop.file, 1000);
                return (
                  <article className="trip-stop-card" key={stop.id} style={{ '--stop-index': index } as React.CSSProperties}>
                    <Link to={`/destinations#${stop.id}`} className="trip-stop-image">
                      <Photo src={ph.src} alt={stop.alt} />
                      <span className="trip-stop-number">{String(index + 1).padStart(2, '0')}</span>
                    </Link>
                    <div className="trip-stop-copy">
                      <span>OPTIONAL STOP</span>
                      <h3><Link to={`/destinations#${stop.id}`}>{stop.title}</Link></h3>
                      <p>{stop.note}</p>
                      <Link className="trip-stop-link" to={`/destinations#${stop.id}`}>Explore place <span aria-hidden="true">↗</span></Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {page.slug !== 'self-drive-car' && (page.gallery || page.highlights || page.places) && (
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
                {page.gallery.map((g) => { const ph = photo(g.file, 900); return (
                  <li key={g.file}><figure><Photo src={ph.src} alt={g.alt} /><a className="credit" href={ph.credit} {...newTab}>Photo: Wikimedia Commons</a></figure></li>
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
      <CtaBand />
    </main>
  );
}
