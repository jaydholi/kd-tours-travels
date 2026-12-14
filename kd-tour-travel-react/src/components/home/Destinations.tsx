import { destinations, enquire, newTab } from '../../data/site';
import Photo from '../common/Photo';
import SectionHead from '../common/SectionHead';

export default function Destinations() {
  return (
    <section className="section" id="destinations" aria-labelledby="destinations-title">
      <div className="container">
        <SectionHead id="destinations-title" title="Explore" accent="Kutch" text="Salt desert, coast, hill views and palaces for your Kutch tour package." />
        <div className="gallery">
          {destinations.map((d) => (
            <figure className="tile" key={d.title}>
              <Photo src={d.src} alt={d.alt} />
              <figcaption>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                <a className="credit" href={d.credit} {...newTab} aria-label={`Photo credit and licence for ${d.title}`}>Photo: Wikimedia Commons</a>
              </figcaption>
            </figure>
          ))}
          <div className="tile tile-cta">
            <h3>Planning a Kutch tour?</h3>
            <p>Share your dates and the places on your list.</p>
            <a className="btn btn-dark" href={enquire('a Kutch tour package')} {...newTab}>Enquire Now</a>
          </div>
        </div>
      </div>
    </section>
  );
}
