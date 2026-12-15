import { useReveal } from '../useReveal';
import { photo } from '../data/site';
import Feature from '../components/common/Feature';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import Packages from '../components/home/Packages';
import Contact from '../components/home/Contact';

const landmarks = [
  'Great Rann of Kutch and the White Desert, with salt flats to the horizon.',
  'Bhuj, with Aina Mahal, the palace of mirrors, and its old bazaars.',
  'Mandvi beach and Vijay Vilas Palace on the coast.',
  'Kala Dungar, the Black Hill, with wide views across the Rann.',
  'Routes planned around the places you most want to see.',
];
const holiday = [
  'Car rental, self drive car, one way taxi and group vehicles.',
  'Local Kutch knowledge from a team based in Meghpar.',
  'Tour packages shaped around your interests and dates.',
  'Comfortable, safe and reliable travel as our goal on every trip.',
  'Rann Utsav booking and travel assistance.',
];

export default function Home() {
  useReveal();
  return (
    <main id="main">
      <Hero />
      <Services />
      <Packages />
      <Feature
        id="destinations"
        title="Your travel partner for the landmarks of Kutch and Gujarat"
        items={landmarks}
        shots={[
          { ...photo('Aina Mahal 01.jpg', 800), alt: 'Aina Mahal in Bhuj' },
          { ...photo('Vijay Vilas Palace.jpg', 800), alt: 'Vijay Vilas Palace near Mandvi' },
        ]}
      />
      <Contact />
      <Feature
        id="about"
        title="KD Tours & Travels has all you need for your Kutch holiday"
        items={holiday}
        reverse
        cta
        shots={[
          { ...photo('Vijay Vilas Palace Mandvi 01.jpg', 800), alt: 'Vijay Vilas Palace in Mandvi' },
          { ...photo('White Rann of Kutch.jpg', 800), alt: 'The White Rann of Kutch' },
        ]}
      />
    </main>
  );
}
