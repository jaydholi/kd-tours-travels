import Feature from '../common/Feature';
import { photo } from '../../data/site';

export default function About() {
  return (
    <Feature
      id="about"
      title="Travel With Confidence. Explore Without Limits."
      lead="KD Tours & Travels provides travel services across Bhuj, Kutch and Gujarat. Our goal is a comfortable, safe and reliable trip that you remember well."
      items={[
        'Comfortable journeys for every route.',
        'Reliable travel assistance, direct from our team.',
        'Local Kutch knowledge, from Meghpar.',
        'Services for individuals, families and groups.',
      ]}
      shots={[
        { ...photo('Aina Mahal 01.jpg', 800), alt: 'Aina Mahal in Bhuj' },
        { ...photo('Vijay Vilas Palace Mandvi 02.jpg', 800), alt: 'Vijay Vilas Palace in Mandvi' },
      ]}
    />
  );
}
