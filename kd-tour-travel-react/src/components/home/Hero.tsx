import { Component, Suspense, lazy, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, MessageCircle, Phone, Route, Users } from 'lucide-react';
import { wa, newTab, TEL_MAIN, vehiclePhotos } from '../../data/site';
import VehicleArt from '../common/VehicleArt';

const Scene3D = lazy(() => import('../Scene3D'));

const Fallback = () => (
  <div className="scene-fallback">
    <VehicleArt kind="suv" label="SUV" />
  </div>
);

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

const highlights = [
  [Route, 'Nine travel services', 'Taxi, rental, tours and groups'],
  [MapPin, 'Bhuj, Kutch & Gujarat', 'Based in Meghpar, Kutch'],
  [Users, 'Solo to group travel', 'Cars to mini bus'],
  [MessageCircle, 'Direct WhatsApp booking', 'Talk to Chandrakant'],
] as const;

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState(hasWebGL);
  const [photoFailed, setPhotoFailed] = useState(false);
  const hero = photoFailed ? undefined : vehiclePhotos.hero;

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-road" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-tagline">Your Journey, Our Responsibility.</p>
          <h1 id="hero-title">
            Explore Kutch &amp; Gujarat <span>in Comfort and Style.</span>
          </h1>
          <p className="hero-text">
            Discover Bhuj, Kutch and Gujarat with comfortable, safe and reliable travel services from KD Tours &amp; Travels.
          </p>
          <div className="actions">
            <a className="btn btn-orange" href="#services">Explore Our Services</a>
            <a className="btn btn-dark" href={TEL_MAIN}><Phone size={17} aria-hidden="true" /> Call Now</a>
            <a className="btn btn-green" href={wa('Hello KD Tours & Travels, I would like to plan a trip.')} {...newTab}>
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp Enquiry
            </a>
          </div>
        </motion.div>
        <div className="hero-visual">
          {hero ? (
            <motion.figure
              className="hero-frame"
              initial={reduce ? false : { opacity: 0, x: 160 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={hero.src} alt="White Toyota Innova Crysta, representative photo" onError={() => setPhotoFailed(true)} />
              {hero.credit && <a className="credit" href={hero.credit} {...newTab}>Photo: Wikimedia Commons</a>}
            </motion.figure>
          ) : webgl ? (
            <SceneBoundary>
              <Suspense fallback={<Fallback />}>
                <Scene3D animate={!reduce} onLost={() => setWebgl(false)} />
              </Suspense>
            </SceneBoundary>
          ) : (
            <Fallback />
          )}
        </div>
      </div>
      <ul className="container highlights">
        {highlights.map(([Icon, title, text]) => (
          <li key={title}>
            <Icon size={24} aria-hidden="true" />
            <div><strong>{title}</strong><span>{text}</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
