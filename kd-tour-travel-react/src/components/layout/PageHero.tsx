import { Link } from 'react-router-dom';
import { photo, newTab } from '../../data/site';
import Parallax from '../common/Parallax';
import Photo from '../common/Photo';

/** Photographic page header with breadcrumb and the page's single H1. */
export default function PageHero({ title, lead, bg, trail }: { title: string; lead: string; bg: string; trail: { label: string; to?: string }[] }) {
  const p = photo(bg, 1800);
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <Parallax><Photo src={p.src} alt="" eager /></Parallax>
      <div className="container">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/">Home</Link>
          {trail.map((t) => (t.to ? <Link key={t.label} to={t.to}>{t.label}</Link> : <span key={t.label} aria-current="page">{t.label}</span>))}
        </nav>
        <h1 id="page-title">{title}</h1>
        <p>{lead}</p>
      </div>
      <a className="credit" href={p.credit} {...newTab}>Photo: Wikimedia Commons</a>
    </section>
  );
}
