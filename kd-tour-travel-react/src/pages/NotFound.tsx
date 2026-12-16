import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found | KD Tours & Travels', '');
  return (
    <main id="main" className="section">
      <div className="container head">
        <h1 className="h2">This page does not exist</h1>
        <p>Go back to the homepage or see our services.</p>
        <div className="cta-actions" style={{ justifyContent: 'center', marginTop: 20 }}>
          <Link className="btn" to="/">Home</Link><Link className="btn btn-ink" to="/services">Services</Link>
        </div>
      </div>
    </main>
  );
}
