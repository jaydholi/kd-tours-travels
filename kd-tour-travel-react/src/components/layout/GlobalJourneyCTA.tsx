import { ArrowRight, CheckCircle2, MessageCircle, PhoneCall, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { newTab, TEL_MAIN, wa } from '../../data/site';

export default function GlobalJourneyCTA() {
  const { pathname } = useLocation();
  const serviceMatch = pathname.match(/^\/services\/([^/]+)/);
  const serviceLabel = serviceMatch?.[1]?.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
  const message = serviceLabel
    ? `Hello KD Tours & Travels, I would like help with ${serviceLabel}. Please share the details.`
    : 'Hello KD Tours & Travels, I would like help planning a journey. Please get in touch.';
  return (
    <section className="global-journey-cta" aria-labelledby="global-journey-title">
      <div className="container global-journey-inner">
        <div className="global-journey-copy">
          <span className="global-journey-kicker"><Sparkles size={14} /> YOUR NEXT JOURNEY STARTS HERE</span>
          <h2 id="global-journey-title">Let’s make the road part of the experience.</h2>
          <p>Tell us where you’d like to go. We’ll help you find the right travel option and plan the next step.</p>
          <div className="global-journey-trust"><span><CheckCircle2 size={15} /> Personal assistance</span><span><CheckCircle2 size={15} /> Travel planned around you</span></div>
        </div>
        <div className="global-journey-actions">
          <Link className="global-journey-primary" to="/contact">Plan your journey <ArrowRight size={18} /></Link>
          <a className="global-journey-whatsapp" href={wa(message)} {...newTab}><MessageCircle size={18} /> WhatsApp us</a>
          <a className="global-journey-call" href={TEL_MAIN}><PhoneCall size={15} /> Prefer to call? Speak with our team</a>
        </div>
        <span className="global-journey-orbit global-journey-orbit-one" aria-hidden="true" />
        <span className="global-journey-orbit global-journey-orbit-two" aria-hidden="true" />
      </div>
    </section>
  );
}
