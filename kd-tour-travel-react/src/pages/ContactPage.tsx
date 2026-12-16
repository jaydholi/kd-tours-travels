import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Contact from '../components/home/Contact';

export default function ContactPage() {
  usePageMeta('Contact KD Tours & Travels | Meghpar – Kutch', 'Call or WhatsApp KD Tours & Travels on +91 76218 13464, or send a quick inquiry.');
  return (
    <main id="main">
      <PageHero title="Contact Us" lead="Call, message on WhatsApp or send a quick inquiry. We will help you plan your journey." bg="Camel herd Kutch IMG 1895.jpg" trail={[{ label: 'Contact' }]} />
      <Contact />
    </main>
  );
}
