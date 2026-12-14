import { Component, Suspense, lazy, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { wa, newTab } from '../../data/site';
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

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-horizon" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 id="hero-title">Explore Kutch &amp; Gujarat in Comfort and Style.</h1>
          <p className="hero-tagline">Your Journey, Our Responsibility.</p>
          <p className="hero-text">
            Discover Bhuj, Kutch and Gujarat with comfortable, safe and reliable travel services from KD Tours &amp; Travels.
          </p>
          <div className="actions">
            <a className="btn btn-orange" href="#services">Explore Our Services</a>
            <a className="btn btn-ghost" href={wa('Hello KD Tours & Travels, I would like to plan a trip.')} {...newTab}>
              WhatsApp Enquiry
            </a>
          </div>
        </motion.div>
        <div className="hero-visual">
          {webgl ? (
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
    </section>
  );
}
