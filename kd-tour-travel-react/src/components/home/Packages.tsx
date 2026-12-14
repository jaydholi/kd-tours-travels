import { destinations, enquire, newTab, photo } from '../../data/site';
import Photo from '../common/Photo';
import SectionHead from '../common/SectionHead';

const by = (title: string) => destinations.find((d) => d.title === title)!;

const packages = [
  { ...photo('Somnath temple Gujarat India.jpg'), alt: 'Somnath Temple in Gujarat', title: 'Gujarat Tour Package', text: 'Temples, heritage and road trips across Gujarat, planned around your dates.' },
  { ...by('Bhuj'), title: 'Kutch Tour Package', text: 'Bhuj, Mandvi, Kala Dungar and more in one trip.' },
  { ...by('White Desert'), title: 'Rann Utsav Package', text: 'White Rann travel and booking assistance.' },
];

export default function Packages() {
  return (
    <section className="section tinted" id="packages" aria-labelledby="packages-title">
      <div className="container">
        <SectionHead id="packages-title" title="Kutch & Gujarat" accent="Tour Packages" text="For families, couples and groups. Tell us where you want to go." />
        <div className="grid-3">
          {packages.map((p) => (
            <article className="card package" key={p.title}>
              <div className="package-photo">
                <Photo src={p.src} alt={p.alt} />
                <a className="credit" href={p.credit} {...newTab}>Photo: Wikimedia Commons</a>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <a className="btn btn-orange" href={enquire(`the ${p.title}`)} {...newTab}>Enquire Now</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
