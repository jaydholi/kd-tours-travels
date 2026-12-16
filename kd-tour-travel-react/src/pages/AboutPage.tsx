import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import About from '../components/home/About';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Fleet from '../components/home/Fleet';
import CtaBand from '../components/common/CtaBand';
import Faq from '../components/common/Faq';
import Contact from '../components/home/Contact';

export default function AboutPage() {
  usePageMeta('About KD Tours & Travels | Meghpar – Kutch', 'KD Tours & Travels provides comfortable, safe and reliable travel services across Bhuj, Kutch and Gujarat.');
  return (
    <main id="main">
      <PageHero title="About KD Tours & Travels" lead="Travel services across Bhuj, Kutch and Gujarat, from Meghpar." bg="Aina Mahal 01.jpg" trail={[{ label: 'About' }]} />
      <About />
      <WhyChooseUs />
      <Fleet />
      <Faq />
      <CtaBand />
      <Contact />
    </main>
  );
}
