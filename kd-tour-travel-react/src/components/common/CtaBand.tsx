import { MessageCircle, Phone } from 'lucide-react';
import { enquire, newTab, TEL_MAIN } from '../../data/site';

/** Closing call to action for inner pages. */
export default function CtaBand({ title = 'Ready to plan your trip?', text = 'Call or message us with your route and dates. We will confirm the details with you directly.', subject = 'a trip' }: { title?: string; text?: string; subject?: string }) {
  return (
    <section className="cta-band" aria-label="Contact KD Tours & Travels">
      <div className="container cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <a className="btn" href={TEL_MAIN}><Phone size={17} aria-hidden="true" /> Call Now</a>
          <a className="btn btn-green" href={enquire(subject)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> WhatsApp Us</a>
        </div>
      </div>
    </section>
  );
}
