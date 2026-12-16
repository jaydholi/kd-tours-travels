import { Link } from 'react-router-dom';

/** Rann Utsav promo strip directly under the hero. */
export default function PromoBanner() {
  return (
    <aside className="promo" aria-label="Rann Utsav">
      <div className="container promo-inner">
        <p><strong>Rann Utsav</strong> on the White Rann. Ask us about booking and the journey there and back.</p>
        <Link className="btn btn-ink" to="/rann-utsav">Explore</Link>
      </div>
    </aside>
  );
}
