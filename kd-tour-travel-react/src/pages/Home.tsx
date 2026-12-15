import { useReveal } from '../useReveal';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import Packages from '../components/home/Packages';
import Routes from '../components/home/Routes';
import Fleet from '../components/home/Fleet';
import RannUtsavSection from '../components/home/RannUtsav';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Steps from '../components/home/Steps';
import Destinations from '../components/home/Destinations';
import About from '../components/home/About';
import Faq from '../components/home/Faq';
import Contact from '../components/home/Contact';

export default function Home() {
  useReveal();
  return (
    <main id="main">
      <Hero />
      <Services />
      <Packages />
      <Routes />
      <Fleet />
      <RannUtsavSection />
      <WhyChooseUs />
      <Steps />
      <Destinations />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}
