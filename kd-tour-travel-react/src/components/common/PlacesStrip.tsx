import { Link, useLocation } from 'react-router-dom';
import { destinations, nepalDestinations, chhapaiyaDestinations } from '../../data/site';
import Photo from './Photo';


const chardhamDestinations = [
  {
    title: 'Yamunotri Temple',
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20shrine.jpg?width=1600',
    credit: 'https://commons.wikimedia.org/wiki/File:Yamunotri_shrine.jpg',
    alt: 'Yamunotri shrine in the Garhwal Himalayas',
  },
  {
    title: 'Gangotri Temple',
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri_temple_front_view_WTK20150915-IMG_0518.jpg?width=1400',
    credit: 'https://commons.wikimedia.org/wiki/File:Gangotri_temple_front_view_WTK20150915-IMG_0518.jpg',
    alt: 'White Gangotri Temple against the Himalayan mountains',
  },
  {
    title: 'Kedarnath Temple',
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath_Temple.jpg?width=1400',
    credit: 'https://commons.wikimedia.org/wiki/File:Kedarnath_Temple.jpg',
    alt: 'Kedarnath Temple beneath snow-covered Himalayan peaks',
  },
  {
    title: 'Badrinath Temple',
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath_Temple.jpg?width=1400',
    credit: 'https://commons.wikimedia.org/wiki/File:Badrinath_Temple.jpg',
    alt: 'Colourful entrance of Badrinath Temple in Uttarakhand',
  },
  {
    title: 'Mana Village',
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mana_Village_badrinath.jpg?width=1200',
    credit: 'https://commons.wikimedia.org/wiki/File:Mana_Village_badrinath.jpg',
    alt: 'Mana village beneath the high Himalayan mountains',
  },
  {
    title: 'Rishikesh',
    src: 'https://images.squarespace-cdn.com/content/v1/54aa8731e4b0a068cec7600b/1649322535358-ZQSC0L28GVGWDPYVHE6S/IMG_2411.jpg',
    credit: 'https://www.capetownretreats.co.za/blog/2022/4/7/welcome-to-the-yoga-capital-of-the-world',
    alt: 'Suspension bridge across the Ganges in Rishikesh',
  },
  {
    title: 'Haridwar',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Clock_Tower%2C_at_Har-ki-Pauri%2C_Haridwar.jpg/1600px-Clock_Tower%2C_at_Har-ki-Pauri%2C_Haridwar.jpg',
    credit: 'https://commons.wikimedia.org/wiki/File:Clock_Tower,_at_Har-ki-Pauri,_Haridwar.jpg',
    alt: 'Har Ki Pauri ghat and clock tower beside the Ganges in Haridwar',
  },
];

/** Continuously moving destination marquee; duplicate set makes the loop seamless. */
export default function PlacesStrip() {
  const path = useLocation().pathname.replace(/\/$/, '');
  const isNepalYatra = path === '/services/nepal-yatra';
  const isChhapaiyaYatra = path === '/services/chhapaiya-yatra';
  const isChardhamYatra = path === '/services/chardham-yatra';
  const places = isNepalYatra ? nepalDestinations : isChhapaiyaYatra ? chhapaiyaDestinations : isChardhamYatra ? chardhamDestinations : destinations;
  return (
    <section className="section places-strip-section" aria-labelledby="places-title">
      <div className="container">
        <header className="head places-strip-heading">
          <h2 id="places-title">Places to combine with your trip</h2>
          <p>Add a stop on the way. Tell us which places you would like to see.</p>
        </header>
      </div>
      <div className="places-marquee" aria-label={isNepalYatra ? "Nepal destinations" : isChhapaiyaYatra ? "Chhapaiya and Ayodhya pilgrimage places" : isChardhamYatra ? "Chardham Yatra destinations" : "Kutch destinations"}>
        <ul className="strip places-strip-track" aria-label={isNepalYatra ? "Nepal places moving from right to left" : isChhapaiyaYatra ? "Chhapaiya and Ayodhya places moving from right to left" : "Kutch places moving from right to left"}>
          {[...places, ...places].map((d, index) => (
            <li key={`${d.title}-${index}`} aria-hidden={index >= places.length}>
              <Link to="/destinations" tabIndex={index >= places.length ? -1 : 0}>
                <div className="strip-photo"><Photo src={d.src} alt={index >= places.length ? '' : d.alt} /></div>
                <h3>{d.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
