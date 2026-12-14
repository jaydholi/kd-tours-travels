import Hero from '../components/home/Hero';
import About from '../components/home/About';
import Services from '../components/home/Services';
import Destinations from '../components/home/Destinations';
import Fleet from '../components/home/Fleet';
import RannUtsavSection from '../components/home/RannUtsav';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Contact from '../components/home/Contact';

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Services />
      <Destinations />
      <Fleet />
      <RannUtsavSection />
      <WhyChooseUs />
      <Contact />
    </main>
  );
}
