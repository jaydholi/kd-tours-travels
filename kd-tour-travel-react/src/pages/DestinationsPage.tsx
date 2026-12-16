import { Check, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { destinations, enquire, newTab } from '../data/site';
import { placeFacts, servicePath } from '../data/pages';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Photo from '../components/common/Photo';
import CtaBand from '../components/common/CtaBand';

export default function DestinationsPage() {
  usePageMeta('Kutch Destinations | KD Tours & Travels', 'Great Rann of Kutch, White Desert, Bhuj, Mandvi, Kala Dungar, Aina Mahal and Vijay Vilas Palace. Plan your Kutch trip with KD Tours & Travels.');
  return (
    <main id="main">
      <PageHero title="Explore Kutch" lead="Salt desert, coast, hill views and palaces. Tell us which places you want to see and we will help plan the route." bg="Rann of Kutch - White Desert.jpg" trail={[{ label: 'Destinations' }]} />
      <section className="section">
        <div className="container places">
          {destinations.map((d, i) => (
            <article className={i % 2 ? 'place flip' : 'place'} key={d.title}>
              <figure className="place-photo">
                <Photo src={d.src} alt={d.alt} />
                <a className="credit" href={d.credit} {...newTab} aria-label={`Photo credit and licence for ${d.title}`}>Photo: Wikimedia Commons</a>
              </figure>
              <div className="place-copy">
                <h2>{d.title}</h2>
                <p className="lead">{d.text}</p>
                <ul className="ticks">{(placeFacts[d.title] ?? []).map((f) => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}</ul>
                <div className="row">
                  <a className="btn btn-green" href={enquire(`a trip to ${d.title}`)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Plan This Trip</a>
                  <Link className="btn btn-ink" to={servicePath('Kutch Tour Package')}>Kutch Tour Package</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Not sure where to start?" text="Share your dates and the places on your list and we will suggest a route." subject="a Kutch tour" />
    </main>
  );
}
