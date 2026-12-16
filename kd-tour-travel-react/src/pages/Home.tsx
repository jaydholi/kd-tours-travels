import HeroSlider from '../components/HeroSlider';
import PromoBanner from '../components/home/PromoBanner';
import Marquee from '../components/common/Marquee';
import RoadDivider from '../components/common/RoadDivider';
import About from '../components/home/About';
import Services from '../components/home/Services';
import Packages from '../components/home/Packages';
import Destinations from '../components/home/Destinations';
import Fleet from '../components/home/Fleet';
import RannUtsav from '../components/home/RannUtsav';
import WhyChooseUs from '../components/home/WhyChooseUs';
import KutchGuide from '../components/home/KutchGuide';
import Contact from '../components/home/Contact';

export default function Home() {
  return (
    <main id="main">
      <HeroSlider />
      <PromoBanner />
      <Marquee />
      <About />
      <Services />
      <RoadDivider />
      <Packages />
      <KutchGuide />
      <Destinations />
      <Fleet />
      <RannUtsav />
      <WhyChooseUs />
      <RoadDivider />
      <Contact />
    </main>
  );
}
