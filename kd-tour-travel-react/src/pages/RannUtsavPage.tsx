import { Bus, CalendarDays, MapPinned, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicePath } from '../data/pages';
import { enquire, newTab } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/common/CtaBand';
import RannUtsav from '../components/home/RannUtsav';
import Destinations from '../components/home/Destinations';
import Contact from '../components/home/Contact';

const help = [
  [CalendarDays, 'Booking assistance', 'Ask us about Rann Utsav booking for the dates you prefer.', 'Rann Utsav Booking'],
  [Bus, 'Travel there and back', 'Cars and group vehicles for the journey to the White Rann.', 'Car Rental'],
  [Users, 'Group travel', 'Families, friends and organised groups travelling together.', 'Group Booking'],
  [MapPinned, 'Add a Kutch tour', 'Combine the Rann with Bhuj, Mandvi and more.', 'Kutch Tour Package'],
] as const;

export default function RannUtsavPage() {
  usePageMeta('Rann Utsav Booking & Travel | KD Tours & Travels', 'Travel and booking assistance for Rann Utsav on the White Rann of Kutch. Enquire with KD Tours & Travels, Meghpar.');
  return (
    <main id="main">
      <PageHero title="Rann Utsav" lead="White salt underfoot, a warm sunset and the culture of Kutch around you." bg="Sunset at Rann of Kutch, Dhordo, Gujarat.jpg" trail={[{ label: 'Rann Utsav' }]} />
      <section className="section">
        <div className="container">
          <header className="head">
            <h2>How we help with Rann Utsav</h2>
            <p>Festival dates and availability change each season, so we confirm them with you when you enquire.</p>
          </header>
          <div className="reasons four">
            {help.map(([Icon, title, text, svc]) => (
              <Link className="reason" key={title} to={servicePath(svc)}>
                <Icon size={26} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </Link>
            ))}
          </div>
          <div className="cta-actions" style={{ justifyContent: 'center', marginTop: 28 }}>
            <a className="btn btn-green" href={enquire('Rann Utsav')} {...newTab}>Enquire About Rann Utsav</a>
          </div>
        </div>
      </section>
      <RannUtsav />
      <Destinations />
      <CtaBand title="Planning Rann Utsav?" text="Share your dates and group size and we will help with the travel." subject="Rann Utsav" />
      <Contact />
    </main>
  );
}
