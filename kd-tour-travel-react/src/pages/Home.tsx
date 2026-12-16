import HeroSlider from '../components/HeroSlider';
import Marquee from '../components/common/Marquee';
import RoadDivider from '../components/common/RoadDivider';
import About from '../components/home/About';
import Services from '../components/home/Services';
import Packages from '../components/home/Packages';
import Destinations from '../components/home/Destinations';
import Fleet from '../components/home/Fleet';
import RannUtsav from '../components/home/RannUtsav';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Contact from '../components/home/Contact';

export default function Home() {
  return (
    <main id="main">
      <HeroSlider />
      <Marquee />
      <About />
      <Services />
      <RoadDivider />
      <Packages />
      <Destinations />
      <Fleet />
      <RannUtsav />
      <WhyChooseUs />
      <RoadDivider />
      <Contact />
    </main>
  );
}
