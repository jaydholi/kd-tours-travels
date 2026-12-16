import { Link } from 'react-router-dom';
import { packagePages, packagePath, packageSlugFor, servicePath } from '../data/pages';
import { enquire, newTab, photo } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Photo from '../components/common/Photo';
import Destinations from '../components/home/Destinations';
import CtaBand from '../components/common/CtaBand';
import Faq from '../components/common/Faq';
import Contact from '../components/home/Contact';

export default function TourPackages() {
  usePageMeta('Tour Packages | KD Tours & Travels, Meghpar – Kutch', 'Gujarat, Kutch and Rann Utsav tour packages for families, couples and groups, planned by KD Tours & Travels.');
  return (
    <main id="main">
      <PageHero title="Tour Packages" lead="KD Tours & Travels plans tour packages for families, couples and groups." bg="Rann Utsav Begins (11475093753).jpg" trail={[{ label: 'Tour Packages' }]} />
      <section className="section">
        <div className="container packages">
          {packagePages.map((p) => {
            const ph = photo(p.file, 800);
            return (
              <article className="package" key={p.title}>
                <div className="package-photo">
                  <Photo src={ph.src} alt={p.alt} />
                  <a className="credit" href={ph.credit} {...newTab}>Photo: Wikimedia Commons</a>
                </div>
                <h2 className="h3">{p.title}</h2>
                <p className="muted pad">{p.text}</p>
                <div className="row pad"><Link className="btn btn-ink" to={packagePath(packageSlugFor(p.title))}>Explore All</Link><a className="btn" href={enquire(`the ${p.title}`)} {...newTab}>Enquire Now</a></div>
              </article>
            );
          })}
        </div>
        <p className="note"><Link to={servicePath('Kutch Tour Package')}>See how Kutch tour packages work</Link></p>
      </section>
      <Destinations />
      <Faq />
      <CtaBand />
      <Contact />
    </main>
  );
}
