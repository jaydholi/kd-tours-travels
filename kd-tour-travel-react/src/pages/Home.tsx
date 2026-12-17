import HeroSlider from '../components/HeroSlider';
import QuickBook from '../components/home/QuickBook';
import Journey from '../components/home/Journey';
import BigWords from '../components/common/BigWords';
import PromoBanner from '../components/home/PromoBanner';
import Marquee from '../components/common/Marquee';
import RoadDivider from '../components/common/RoadDivider';
import OneWayRoutes from '../components/home/OneWayRoutes';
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
      <QuickBook />
      <PromoBanner />
      <Marquee />
      <OneWayRoutes />
      <Services />
      <RoadDivider />
      <Packages />
      <Journey />
      <BigWords />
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
