import { Check, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { enquire, newTab } from '../data/site';
import { places, type Place } from '../data/places';
import { servicePath } from '../data/pages';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Photo from '../components/common/Photo';
import PlaceExplorer from '../components/common/PlaceExplorer';
import CtaBand from '../components/common/CtaBand';

const yatraLink: Record<string, string> = {
  'pashupatinath-nepal': 'Nepal Yatra', chhapaiya: 'Chhapaiya Dham Yatra', kedarnath: 'Chardham Yatra', badrinath: 'Chardham Yatra', gangotri: 'Chardham Yatra', yamunotri: 'Chardham Yatra',
};

function PlaceBlock({ p, i }: { p: Place; i: number }) {
  const svc = yatraLink[p.id] ?? 'Kutch Tour Package';
  return (
    <article className={i % 2 ? 'place place-full flip' : 'place place-full'} id={p.id}>
      <figure className="place-photo">
        {p.img ? (
          <>
            <Photo src={p.img.src} alt={p.img.alt} />
            <a className="credit" href={p.img.credit} {...newTab} aria-label={`Photo credit and licence for ${p.title}`}>Photo: Wikimedia Commons</a>
          </>
        ) : (
          <div className="place-fallback" role="img" aria-label={`${p.title}, ${p.region}`}><MapPin size={44} aria-hidden="true" /><span>{p.title}</span></div>
        )}
      </figure>
      <div className="place-copy">
        <p className="place-region"><MapPin size={15} aria-hidden="true" /> {p.region}</p>
        <h3>{p.title}</h3>
        <p className="lead">{p.text}</p>
        <ul className="ticks">{p.points.map((f) => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}</ul>
        <div className="row">
          <a className="btn btn-green" href={enquire(`a trip to ${p.title}`)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Plan This Trip</a>
          <Link className="btn btn-ink" to={servicePath(svc)}>{svc}</Link>
        </div>
      </div>
      <div className="place-extra">
        <h4>How to reach</h4>
        <dl className="reach">{p.reach.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <PlaceExplorer title={p.title} query={p.query} />
      </div>
    </article>
  );
}

export default function DestinationsPage() {
  usePageMeta('Destinations in Kutch and Yatra Places | KD Tours & Travels', 'Kutch destinations and yatra places with how to reach, satellite map and 3D view. Plan your trip with KD Tours & Travels.');
  const kutch = places.filter((p) => p.group === 'kutch');
  const yatra = places.filter((p) => p.group === 'yatra');
  return (
    <main id="main">
      <PageHero title="Destinations" lead="Places in Kutch and on yatra routes, with how to reach each one, a satellite map and a 3D view." bg="Rann of Kutch - White Desert.jpg" trail={[{ label: 'Destinations' }]} />
      <nav className="chips" aria-label="Jump to a place">
        <div className="container">
          {places.map((p) => <a key={p.id} href={`#${p.id}`}>{p.title.split(',')[0]}</a>)}
        </div>
      </nav>
      <section className="section">
        <div className="container places">
          <header className="head"><h2>Explore Kutch</h2><p>Salt desert, coast, hill views and palaces. Distances are approximate road distances from Bhuj.</p></header>
          {kutch.map((p, i) => <PlaceBlock key={p.id} p={p} i={i} />)}
        </div>
      </section>
      <section className="section tinted">
        <div className="container places">
          <header className="head"><h2>Yatra Destinations</h2><p>Places on our Nepal, Chhapaiya and Chardham yatra routes. Routes and days are confirmed with you at enquiry.</p></header>
          {yatra.map((p, i) => <PlaceBlock key={p.id} p={p} i={i} />)}
        </div>
      </section>
      <CtaBand title="Not sure where to start?" text="Share your dates and the places on your list and we will suggest a route." subject="a trip" />
    </main>
  );
}
