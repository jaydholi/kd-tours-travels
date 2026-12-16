import { Link } from 'react-router-dom';
import { packagePath, packageSlugFor } from '../../data/pages';
import { enquire, newTab, photo } from '../../data/site';
import Photo from '../common/Photo';

const backdrop = photo('Rann of Kutch - White Desert.jpg', 1800);
const packages = [
  { title: 'Gujarat Tour Package', alt: 'Somnath Temple in Gujarat', ...photo('Somnath temple Gujarat India.jpg', 800) },
  { title: 'Kutch Tour Package', alt: 'Prag Mahal palace in Bhuj', ...photo('Prag Mahal Palace Bhuj.jpg', 800) },
  { title: 'Kutch Rann Utsav Package', alt: 'Rann Utsav in Kutch', ...photo('Rann Utsav Begins (11475093753).jpg', 800) },
];

export default function Packages() {
  return (
    <section className="section band" id="packages" aria-labelledby="packages-title">
      <Photo src={backdrop.src} alt="" />
      <div className="container">
        <header className="head">
          <h2 id="packages-title">Tour Package</h2>
          <p>KD Tours &amp; Travels plans tour packages for families, couples and groups.</p>
        </header>
        <div className="packages">
          {packages.map((p) => (
            <article className="package" key={p.title}>
              <div className="package-photo">
                <Photo src={p.src} alt={p.alt} />
                <a className="credit" href={p.credit} {...newTab}>Photo: Wikimedia Commons</a>
              </div>
              <h3>{p.title}</h3>
              <Link className="btn" to={packagePath(packageSlugFor(p.title))} aria-label={`Explore the ${p.title}`}>Explore All</Link>
            </article>
          ))}
        </div>
        <p className="note"><Link to="/tour-packages">See all tour packages</Link></p>
      </div>
    </section>
  );
}
