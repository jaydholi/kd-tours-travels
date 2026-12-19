import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type SyntheticEvent, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from 'framer-motion';
import { photo } from '../data/site';
import './HeroSlider.css';

type Zoom = 'in' | 'out' | 'right' | 'rise' | 'left';

type Slide = {
  id: string; label: string; zoom: Zoom; pos: string;
  img?: string; fallback?: string; credit?: string;
  title: string; text: string; cta: string; href: string;
};

/** Local optimized files in /public/hero are tried first; Wikimedia Commons photos are the fallback. */
const withPhoto = (id: string, file: string, rest: Omit<Slide, 'id' | 'img' | 'fallback' | 'credit'>): Slide => {
  const p = photo(file, 2000);
  return { id, img: `/hero/${id}.webp`, fallback: p.src, credit: p.credit, ...rest };
};

export const SLIDES: Slide[] = [
  withPhoto('kutch', 'White Rann of Kutch.jpg', {
    label: 'Welcome', zoom: 'in', pos: '50% 55%', title: 'Greetings from KD Tours & Travels.',
    text: 'We are delighted to make your trip memorable whenever you plan to travel in Bhuj, Kutch or Gujarat.',
    cta: 'Explore Our Services', href: '/services',
  }),
  withPhoto('rann-utsav', 'Sunset at Rann of Kutch, Dhordo, Gujarat.jpg', {
    label: 'Rann Utsav', zoom: 'out', pos: '50% 60%', title: 'Rann Utsav, planned around you.',
    text: 'Travel and booking assistance for your White Rann experience, with the journey there and back arranged.',
    cta: 'Explore Rann Utsav', href: '/rann-utsav',
  }),
  {
    id: 'chhapaiya', label: 'Chhapaiya Dham Yatra', zoom: 'in', pos: '50% 50%', img: '/CHAPPIYA.png', title: 'Chhapaiya Dham Yatra, arranged with care.',
    text: 'Pilgrimage travel to the birthplace of Bhagwan Swaminarayan, planned for families and satsang groups.',
    cta: 'Plan Chhapaiya Dham Yatra', href: '/services/chhapaiya-yatra',
  },
  withPhoto('chardham', 'Badrinath temple.jpg', {
    label: 'Chardham Yatra', zoom: 'right', pos: '50% 45%', title: 'Chardham Yatra, planned ahead.',
    text: 'Yamunotri, Gangotri, Kedarnath and Badrinath, with the travel arranged by KD Tours & Travels.',
    cta: 'Plan Chardham Yatra', href: '/services/chardham-yatra',
  }),
  withPhoto('nepal', 'The Pashupatinath Temple 27.jpg', {
    label: 'Nepal Yatra', zoom: 'rise', pos: '50% 50%', title: 'Nepal Yatra, made simple.',
    text: 'Yatra and tour travel to Nepal, such as Kathmandu and Pashupatinath, planned together with you.',
    cta: 'Plan Nepal Yatra', href: '/services/nepal-yatra',
  }),
];

const DURATION = 2000;
const ease = [0.22, 1, 0.36, 1] as const;

/** Each slide drifts a different way so the set never feels repeated. */
const motions: Record<Zoom, { from: TargetAndTransition; to: TargetAndTransition }> = {
  in: { from: { scale: 1 }, to: { scale: 1.16 } },
  out: { from: { scale: 1.2 }, to: { scale: 1.02 } },
  right: { from: { scale: 1.14, x: '-3.5%' }, to: { scale: 1.14, x: '3.5%' } },
  left: { from: { scale: 1.14, x: '3.5%' }, to: { scale: 1.14, x: '-3.5%' } },
  rise: { from: { scale: 1.1, y: '3%' }, to: { scale: 1.2, y: '-2%' } },
};

/** Original artwork for slides without a verified photograph: warm light, rays and a temple skyline. */
function Scene() {
  return (
    <div className="kd-scene" aria-hidden="true">
      <div className="kd-scene__rays" />
      <div className="kd-scene__sun" />
      <svg viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice">
        <g fill="#2a1408">
          <path d="M800 40c-10 40-34 70-58 110-26 40-36 90-40 150h196c-4-60-14-110-40-150-24-40-48-70-58-110z" />
          <path d="M800 10v40" stroke="#2a1408" strokeWidth="6" />
          <path d="M800 14l34 10-34 10z" />
          <path d="M520 500V330c0-50 24-84 60-130 36 46 60 80 60 130v170zM960 500V330c0-50 24-84 60-130 36 46 60 80 60 130v170z" />
          <path d="M250 500V400c0-34 18-58 44-90 26 32 44 56 44 90v100zM1262 500V400c0-34 18-58 44-90 26 32 44 56 44 90v100z" />
          <path d="M690 500V300h220v200z" />
        </g>
        <g fill="#150a04"><path d="M0 500V450h360l20-18h60l20 18h680l20-18h60l20 18h360v50z" /></g>
      </svg>
    </div>
  );
}

export default function HeroSlider() {
  const reduce = !!useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [usingFallback, setUsingFallback] = useState<Record<string, boolean>>({});
  const root = useRef<HTMLElement>(null);
  const touch = useRef<number | null>(null);
  const n = SLIDES.length;

  const go = useCallback((next: number) => { setI(((next % n) + n) % n); setProgress(0); }, [n]);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => { document.removeEventListener('visibilitychange', onVis); io.disconnect(); };
  }, []);

  const running = !paused && !hidden && !offscreen && !reduce;

  useEffect(() => {
    if (!running) return;
    let raf = 0; let last = performance.now(); let acc = progress * DURATION;
    const tick = (now: number) => {
      acc += now - last; last = now;
      if (acc >= DURATION) { go(i + 1); return; }
      setProgress(acc / DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, i, go]);

  const glow = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); };
  const onTouchStart = (e: TouchEvent) => { touch.current = e.touches[0].clientX; setPaused(true); };
  const onTouchEnd = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
    setPaused(false);
  };
  const useFallback = (id: string, fallback: string) => (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.dataset.fallback === '1') return;
    img.dataset.fallback = '1'; img.src = fallback;
    setUsingFallback((f) => ({ ...f, [id]: true }));
  };

  const s = SLIDES[i];
  const m = motions[s.zoom];
  const t = (delay: number) => (reduce ? { duration: 0 } : { duration: 0.55, ease, delay: delay * 0.5 });

  return (
    <section
      ref={root} id="home" className="kd-hero" tabIndex={0}
      aria-roledescription="carousel" aria-label="KD Tours & Travels highlights"
      onKeyDown={onKey} onPointerMove={glow}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={s.id} className="kd-hero__bg"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.7, ease: 'easeInOut' }}
        >
          <motion.div
            className="kd-hero__zoom"
            initial={reduce ? m.to : m.from} animate={m.to}
            transition={{ duration: reduce ? 0 : DURATION / 1000 + 0.7, ease: 'linear' }}
          >
            {s.img ? (
              <img src={s.img} alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: s.pos }} onError={useFallback(s.id, s.fallback!)} />
            ) : (
              <Scene />
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <div className="kd-hero__scrim" />
      <div className="kd-hero__glow" aria-hidden="true" />

      <div className="kd-hero__content" aria-live={running ? 'off' : 'polite'}>
        <AnimatePresence mode="wait">
          <motion.div
            key={s.id} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${s.label}`}
            exit={{ opacity: 0, y: reduce ? 0 : -14, transition: { duration: 0.2 } }}
          >
            <motion.p className="kd-hero__kicker" initial={{ opacity: 0, x: reduce ? 0 : -16 }} animate={{ opacity: 1, x: 0 }} transition={t(0)}>
              <span>{String(i + 1).padStart(2, '0')}</span>{s.label}
            </motion.p>
            <div className="kd-hero__mask">
              <motion.h1 initial={{ y: reduce ? 0 : '105%' }} animate={{ y: 0 }} transition={t(0.12)}>{s.title}</motion.h1>
            </div>
            <motion.p className="kd-hero__text" initial={{ opacity: 0, y: reduce ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={t(0.5)}>{s.text}</motion.p>
            <motion.div initial={{ opacity: 0, y: reduce ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={t(0.8)}>
              <Link className="kd-hero__cta" to={s.href}>{s.cta}</Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="kd-hero__controls">
        <div className="kd-hero__tabs" role="group" aria-label="Choose slide">
          {SLIDES.map((d, k) => (
            <button type="button" key={d.id} aria-current={k === i} aria-label={`Slide ${k + 1}: ${d.label}`} className={k === i ? 'is-active' : ''} onClick={() => go(k)}>
              <span className="kd-hero__tab-label">{d.label}</span>
              <span className="kd-hero__bar"><span style={{ transform: `scaleX(${k === i ? progress : k < i ? 1 : 0})` }} /></span>
            </button>
          ))}
        </div>
        <div className="kd-hero__arrows">
          <button type="button" className="kd-hero__arrow" aria-label="Previous slide" onClick={() => go(i - 1)}>‹</button>
          <button type="button" className="kd-hero__arrow" aria-label="Next slide" onClick={() => go(i + 1)}>›</button>
        </div>
      </div>
      {s.credit && usingFallback[s.id] && <a className="kd-hero__credit" href={s.credit} target="_blank" rel="noopener noreferrer">Photo: Wikimedia Commons</a>}
    </section>
  );
}
