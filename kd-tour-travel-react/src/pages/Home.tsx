import { useReveal } from '../useReveal';
import HeroSlider from '../components/HeroSlider';
import About from '../components/home/About';
import Services from '../components/home/Services';
import Packages from '../components/home/Packages';
import Destinations from '../components/home/Destinations';
import Fleet from '../components/home/Fleet';
import RannUtsav from '../components/home/RannUtsav';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Contact from '../components/home/Contact';

export default function Home() {
  useReveal();
  return (
    <main id="main">
      <HeroSlider />
      <About />
      <Services />
      <Packages />
      <Destinations />
      <Fleet />
      <RannUtsav />
      <WhyChooseUs />
      <Contact />
    </main>
  );
}
