import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type SyntheticEvent, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { enquire, newTab, photo, wa } from '../data/site';
import './HeroSlider.css';

type Slide = {
  id: string; img: string; fallback: string; credit: string; pos: string; tone: 'ember' | 'sunset' | 'day';
  title: string; text: string; cta: string; href: string;
};

/**
 * Each slide looks for its own optimized image in /public/hero first. Until that file is added,
 * a representative Wikimedia Commons photo is used instead (credit shown bottom right).
 */
const slide = (local: string, commonsFile: string, rest: Omit<Slide, 'img' | 'fallback' | 'credit'>): Slide => {
  const p = photo(commonsFile, 2000);
  return { img: local, fallback: p.src, credit: p.credit, ...rest };
};

export const SLIDES: Slide[] = [
  slide('/hero/suv.webp', 'Toyota Innova Crysta 2.4 Z front right.jpg', {
    id: 'suv', pos: '60% 60%', tone: 'ember', title: 'Greetings from KD Tours & Travels.',
    text: 'We are delighted to make your trip memorable whenever you plan to travel in Bhuj, Kutch or Gujarat.',
    cta: 'Explore Our Services', href: '/services',
  }),
  slide('/hero/white-rann.webp', 'White Rann of Kutch.jpg', {
    id: 'rann', pos: '50% 55%', tone: 'sunset', title: 'Experience the Magic of Kutch.',
    text: 'Discover the beauty of the White Rann and the unforgettable landscapes of Kutch.',
    cta: 'Explore Kutch', href: '/destinations',
  }),
  slide('/hero/traveller.webp', 'Force Traveller Luxury.jpg', {
    id: 'group', pos: '55% 50%', tone: 'day', title: 'Every Journey Is Better Together.',
    text: 'Comfortable transportation solutions for families, groups and memorable journeys.',
    cta: 'Enquire for Group Travel', href: wa("Hello KD Tours & Travels, I'd like to enquire about group travel. Please share details."),
  }),
  slide('/hero/gujarat-road.webp', 'Vijay Vilas Palace Mandvi 01.jpg', {
    id: 'gujarat', pos: '50% 60%', tone: 'day', title: 'See More. Travel Better.',
    text: 'Explore Bhuj, Mandvi and the remarkable destinations of Gujarat with KD Tours & Travels.',
    cta: 'Plan Your Journey', href: '/contact',
  }),
  slide('/hero/yatra.webp', 'Somnath temple Gujarat India.jpg', {
    id: 'yatra', pos: '50% 50%', tone: 'ember', title: 'Yatras, Arranged with Care.',
    text: 'Chhapaiya Yatra, Nepal Yatra and Chardham Yatra travel for families and groups.',
    cta: 'Plan a Yatra', href: '/services/chardham-yatra',
  }),
  slide('/hero/rann-utsav.webp', 'Sunset at Rann of Kutch, Dhordo, Gujarat.jpg', {
    id: 'utsav', pos: '50% 50%', tone: 'sunset', title: 'Make Your Kutch Journey Memorable.',
    text: 'Planning your Rann Utsav experience? Let us help with your transportation and travel requirements.',
    cta: 'Enquire on WhatsApp', href: enquire('Rann Utsav'),
  }),
];

const DURATION = 6000;
const ease = [0.22, 1, 0.36, 1] as const;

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

  const go = useCallback((next: number) => {
    setI(((next % n) + n) % n);
    setProgress(0);
  }, [n]);

  // Pause when the tab is hidden or the hero is off-screen.
  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => { document.removeEventListener('visibilitychange', onVis); io.disconnect(); };
  }, []);

  const running = !paused && !hidden && !offscreen && !reduce;

  // One animation-frame loop drives both autoplay and the progress bar.
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    let acc = progress * DURATION;
    const tick = (now: number) => {
      acc += now - last;
      last = now;
      if (acc >= DURATION) { go(i + 1); return; }
      setProgress(acc / DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, i, go]);

  const glow = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(i + 1);
    if (e.key === 'ArrowLeft') go(i - 1);
  };
  const onTouchStart = (e: TouchEvent) => { touch.current = e.touches[0].clientX; setPaused(true); };
  const onTouchEnd = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
    setPaused(false);
  };
  const useFallback = (id: string, fallback: string) => (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.dataset.fallback === '1') return;
    img.dataset.fallback = '1';
    img.src = fallback;
    setUsingFallback((f) => ({ ...f, [id]: true }));
  };

  const s = SLIDES[i];
  const t = (delay: number) => (reduce ? { duration: 0 } : { duration: 0.9, ease, delay });
  const external = s.href.startsWith('http');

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
          key={s.id} className={`kd-hero__bg tone-${s.tone}`}
          initial={{ opacity: 0, scale: reduce ? 1 : 1.12 }}
          animate={{ opacity: 1, scale: 1, transition: { opacity: { duration: 1.2 }, scale: { duration: DURATION / 1000 + 2, ease: 'linear' } } }}
          exit={{ opacity: 0, transition: { duration: 1.2 } }}
        >
          <img src={s.img} alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: s.pos }} onError={useFallback(s.id, s.fallback)} />
        </motion.div>
      </AnimatePresence>
      <div className="kd-hero__scrim" />
      <div className="kd-hero__glow" aria-hidden="true" />
      <div className="kd-hero__dust" aria-hidden="true">{Array.from({ length: 14 }, (_, k) => <i key={k} style={{ left: `${(k * 37) % 100}%`, animationDelay: `${(k * 0.9) % 9}s`, animationDuration: `${9 + (k % 5) * 2}s` }} />)}</div>

      <div className="kd-hero__content" aria-live={running ? 'off' : 'polite'}>
        <AnimatePresence mode="wait">
          <motion.div
            key={s.id} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}
            exit={{ opacity: 0, y: reduce ? 0 : -16, transition: { duration: 0.35 } }}
          >
            <div className="kd-hero__mask">
              <motion.h1 initial={{ y: reduce ? 0 : '105%' }} animate={{ y: 0 }} transition={t(0.15)}>{s.title}</motion.h1>
            </div>
            <motion.p initial={{ opacity: 0, y: reduce ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={t(0.5)}>{s.text}</motion.p>
            <motion.div initial={{ opacity: 0, y: reduce ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={t(0.85)}>
              {s.href.startsWith('/') ? (
                <Link className="kd-hero__cta" to={s.href}>{s.cta}</Link>
              ) : (
                <a className="kd-hero__cta" href={s.href} {...(external ? newTab : {})}>{s.cta}</a>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="kd-hero__cue" aria-hidden="true"><span /></div>
      <div className="kd-hero__controls">
        <button type="button" className="kd-hero__arrow" aria-label="Previous slide" onClick={() => go(i - 1)}>‹</button>
        <div className="kd-hero__dots" role="group" aria-label="Choose slide">
          {SLIDES.map((d, k) => (
            <button type="button" key={d.id} aria-current={k === i} aria-label={`Slide ${k + 1}: ${d.title}`} className={k === i ? 'is-active' : ''} onClick={() => go(k)}>
              <span style={{ transform: `scaleX(${k === i ? progress : k < i ? 1 : 0})` }} />
            </button>
          ))}
        </div>
        <button type="button" className="kd-hero__arrow" aria-label="Next slide" onClick={() => go(i + 1)}>›</button>
        {usingFallback[s.id] && <a className="kd-hero__credit" href={s.credit} {...newTab}>Photo: Wikimedia Commons</a>}
      </div>
    </section>
  );
}
