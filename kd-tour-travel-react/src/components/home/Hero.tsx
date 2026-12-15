import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { enquire, newTab, photo, wa } from '../../data/site';
import Photo from '../common/Photo';

const slides = [
  {
    title: 'Explore Kutch & Gujarat in Comfort and Style.',
    text: 'Your Journey, Our Responsibility. Car rental, self drive car and taxi service in Bhuj and Kutch.',
    cta: 'Contact Us',
    href: '#contact',
    alt: 'White Toyota Innova Crysta, representative photo',
    ...photo('Toyota Innova Crysta 2.4 Z front right.jpg', 1400),
  },
  {
    title: 'Explore the Magic of Rann Utsav',
    text: 'White salt, warm sunsets and the culture of Kutch. Ask us about booking and travel.',
    cta: 'Enquire Now',
    href: enquire('Rann Utsav'),
    alt: 'White Rann of Kutch',
    ...photo('White Rann of Kutch.jpg', 1400),
  },
  {
    title: 'Comfortable Travel for Your Whole Group',
    text: 'Tempo Traveller, Force Urbania and mini bus for families, friends and events.',
    cta: 'Contact Us',
    href: wa('Hello KD Tours & Travels, I need a vehicle for a group.'),
    alt: 'Force Traveller, representative photo',
    ...photo('Force Traveller Luxury.jpg', 1400),
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  return (
    <section className="hero" id="home" aria-label="Highlights" aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      {slides.map((s, i) => {
        const Heading = i === 0 ? 'h1' : 'h2';
        const external = !s.href.startsWith('#');
        return (
          <div className={i === index ? 'slide is-active' : 'slide'} key={s.title} inert={i !== index}>
            <div className="container slide-grid">
              <div className="slide-copy">
                <Heading>{s.title}</Heading>
                <p>{s.text}</p>
                <a className="btn" href={s.href} {...(external ? newTab : {})}>{s.cta}</a>
              </div>
              <figure className="slide-photo">
                <Photo src={s.src} alt={s.alt} eager={i === 0} />
                <a className="credit" href={s.credit} {...newTab}>Photo: Wikimedia Commons</a>
              </figure>
            </div>
          </div>
        );
      })}
      <button type="button" className="arrow prev" onClick={() => go(-1)} aria-label="Previous slide"><ChevronLeft /></button>
      <button type="button" className="arrow next" onClick={() => go(1)} aria-label="Next slide"><ChevronRight /></button>
      <div className="dots">
        {slides.map((s, i) => (
          <button type="button" key={s.title} aria-label={`Show slide ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} />
        ))}
      </div>
    </section>
  );
}
