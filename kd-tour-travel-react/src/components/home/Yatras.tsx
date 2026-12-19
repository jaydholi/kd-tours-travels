import { Link } from 'react-router-dom';
import { Check, MapPin, MessageCircle } from 'lucide-react';
import { servicePages, servicePath } from '../../data/pages';
import { enquire, newTab, photo } from '../../data/site';
import Photo from '../common/Photo';

const yatras = [
  { title: 'Nepal Yatra', file: 'The Pashupatinath Temple 27.jpg', alt: 'Pashupatinath Temple in Kathmandu, Nepal', place: 'Kathmandu, Nepal' },
  { title: 'Chhapaiya Dham Yatra', file: '', alt: '', place: 'Gonda, Uttar Pradesh' },
  { title: 'Chardham Yatra', file: '/BADRINATH.png', alt: 'Badrinath temple in Uttarakhand', place: 'Uttarakhand' },
];

/** Yatra cards for the home page. Content comes from the service pages so the two never disagree. */
export default function Yatras() {
  return (
    <section className="section yatras" id="yatra" aria-labelledby="yatra-title">
      <div className="container">
        <header className="head">
          <h2 id="yatra-title">Yatra Packages</h2>
          <p>Nepal, Chhapaiya Dham and Chardham, with the vehicle, route and plan arranged by KD Tours &amp; Travels. Routes, days and rates are confirmed with you at enquiry.</p>
        </header>
        <div className="yatra-grid">
          {yatras.map((y) => {
            const page = servicePages.find((p) => p.title === y.title)!;
            const ph = y.file ? (y.file.startsWith('/') ? { src: y.file, credit: '' } : photo(y.file, 900)) : null;
            return (
              <article className="yatra" key={y.title}>
                <figure className="yatra-photo">
                  {ph ? (
                    <>
                      <Photo src={ph.src} alt={y.alt} />
                      {ph.credit && <a className="credit" href={ph.credit} {...newTab}>Photo: Wikimedia Commons</a>}
                    </>
                  ) : (
                    <div className="place-fallback" role="img" aria-label={y.title}><MapPin size={40} aria-hidden="true" /><span>Chhapaiya Dham</span></div>
                  )}
                  <span className="yatra-place"><MapPin size={14} aria-hidden="true" /> {y.place}</span>
                </figure>
                <div className="yatra-body">
                  <h3>{y.title}</h3>
                  <p className="muted">{page.intro}</p>
                  <ul className="ticks">{(page.highlights?.items ?? page.goodFor).slice(0, 3).map((i) => <li key={i}><Check size={16} aria-hidden="true" />{i}</li>)}</ul>
                  <div className="row">
                    <Link className="btn btn-ink" to={servicePath(y.title)}>Explore Yatra</Link>
                    <a className="btn btn-green" href={enquire(y.title)} {...newTab}><MessageCircle size={16} aria-hidden="true" /> Enquire</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
