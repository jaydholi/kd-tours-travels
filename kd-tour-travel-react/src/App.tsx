import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/layout/WhatsAppButton';
import ScrollManager from './components/layout/ScrollManager';
import ScrollProgress from './components/layout/ScrollProgress';
import BackToTop from './components/layout/BackToTop';
import GlobalJourneyCTA from './components/layout/GlobalJourneyCTA';
import useTilt from './hooks/useTilt';
import { useReveal } from './useReveal';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesIndex from './pages/ServicesIndex';
import ServicePage from './pages/ServicePage';
import TourPackages from './pages/TourPackages';
import ContactPage from './pages/ContactPage';
import DestinationsPage from './pages/DestinationsPage';
import FleetPage from './pages/FleetPage';
// import RannUtsavPage from './pages/RannUtsavPage';
import { PackageDetail } from './pages/ServicePage';
import NotFound from './pages/NotFound';

export default function App() {
  const { pathname } = useLocation();
  useReveal(pathname);
  useTilt();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesIndex />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/tour-packages" element={<TourPackages />} />
        <Route path="/tour-packages/:slug" element={<PackageDetail />} />
        <Route path="/tourism" element={<Navigate to="/destinations" replace />} />
        <Route path="/places-in-kutch" element={<Navigate to="/destinations" replace />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/fleet" element={<FleetPage />} />
        {/* <Route path="/rann-utsav" element={<RannUtsavPage />} /> */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <GlobalJourneyCTA />
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
