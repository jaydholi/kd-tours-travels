import { Link } from 'react-router-dom';
import { servicePages, servicePath } from '../data/pages';
import { enquire, newTab } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Vehicle from '../components/common/Vehicle';
import Faq from '../components/common/Faq';
import Contact from '../components/home/Contact';

export default function ServicesIndex() {
  usePageMeta('Services | KD Tours & Travels, Meghpar – Kutch', 'Car rental, self drive, Tempo Traveller, Force Urbania, mini bus, one way taxi, Kutch tour package, Rann Utsav booking, Chhapaiya, Nepal and Chardham yatra, and group booking.');
  return (
    <main id="main">
      <PageHero title="Our Services" lead="Car rental, group vehicles, tour packages and yatras for a memorable trip in Bhuj, Kutch and Gujarat." bg="White Rann Longview.jpg" trail={[{ label: 'Services' }]} />
      <section className="section">
        <div className="container fleet">
          {servicePages.map((p) => (
            <article className="vehicle" key={p.slug}>
              <div className="stage"><Vehicle kind={p.art} label={p.title} /></div>
              <div className="vehicle-body">
                <h2 className="h3"><Link to={servicePath(p.title)}>{p.title}</Link></h2>
                <p className="muted">{p.intro}</p>
                <div className="row">
                  <Link className="btn btn-ink" to={servicePath(p.title)}>View Details</Link>
                  <a className="btn" href={enquire(p.title)} {...newTab}>Book Now</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Faq />
      <Contact />
    </main>
  );
}
