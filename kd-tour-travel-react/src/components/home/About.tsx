import { photo, newTab } from '../../data/site';
import Photo from '../common/Photo';

const picture = photo('White salt desert at Rann of Kutch.jpg', 1000);
const points = [
  ['Comfortable journeys', 'Vehicle options chosen around your route and group.'],
  ['Reliable travel assistance', 'Speak directly with us about dates, pickup and stops.'],
  ['Local Kutch knowledge', 'At home on the roads around Bhuj and Kutch.'],
  ['For everyone', 'Individuals, families and groups.'],
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container split">
        <div className="about-photo">
          <Photo src={picture.src} alt="White salt desert in Kutch" />
          <a className="credit" href={picture.credit} {...newTab}>Photo: Wikimedia Commons</a>
        </div>
        <div>
          <div className="head head-left">
            <h2 id="about-title">A Travel Partner <span>from Kutch</span></h2>
            <p>
              Greetings from KD Tours &amp; Travels! We are delighted to help make your trip memorable whenever you travel in Bhuj,
              Kutch or Gujarat. Our goal is comfortable, safe and reliable travel.
            </p>
          </div>
          <ul className="points">
            {points.map(([title, text]) => (
              <li className="card" key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
