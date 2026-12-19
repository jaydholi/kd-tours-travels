import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { photo, newTab } from '../../data/site';
import Parallax from '../common/Parallax';
import Photo from '../common/Photo';

/** Photographic page header with breadcrumb and the page's single H1. */
export default function PageHero({ title, lead, bg, video, trail }: { title: string; lead: string; bg: string; video?: string; trail: { label: string; to?: string }[] }) {
  const p = bg ? (bg.startsWith('/') ? { src: bg, credit: '' } : photo(bg, 1800)) : null;
  const reduce = !!useReducedMotion();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduce ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const } });
  return (
    <section className="page-hero" aria-labelledby="page-title">
      {p && <Parallax><Photo src={p.src} alt="" eager /></Parallax>}
      {video && <video className="page-hero-video" autoPlay muted loop playsInline preload="metadata" poster={p?.src}><source src={video} type="video/mp4" /></video>}
      <div className="container">
        <motion.nav aria-label="Breadcrumb" className="crumbs" {...rise(0)}>
          <Link to="/">Home</Link>
          {trail.map((t) => (t.to ? <Link key={t.label} to={t.to}>{t.label}</Link> : <span key={t.label} aria-current="page">{t.label}</span>))}
        </motion.nav>
        <motion.h1 id="page-title" {...rise(0.12)}>{title}</motion.h1>
        <motion.p {...rise(0.26)}>{lead}</motion.p>
      </div>
      {/* {p && <a className="credit" href={p.credit} {...newTab}>Photo: Wikimedia Commons</a>} */}
    </section>
  );
}
