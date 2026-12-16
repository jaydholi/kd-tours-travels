import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { newTab, PHONE_ALT, PHONE_MAIN, TEL_ALT, TEL_MAIN, wa } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Faq from '../components/common/Faq';
import Contact from '../components/home/Contact';

export default function ContactPage() {
  usePageMeta('Contact KD Tours & Travels | Meghpar – Kutch', 'Call or WhatsApp KD Tours & Travels on +91 76218 13464, or send a quick inquiry.');
  return (
    <main id="main">
      <PageHero title="Contact Us" lead="Call, message on WhatsApp or send a quick inquiry. We will help you plan your journey." bg="Camel herd Kutch IMG 1895.jpg" trail={[{ label: 'Contact' }]} />
      <section className="section">
        <div className="container reasons three">
          <a className="reason" href={TEL_MAIN}><Phone size={26} aria-hidden="true" /><h3>Call us</h3><p>Chandrakant<br />{PHONE_MAIN}<br /><span className="muted">{PHONE_ALT}</span></p></a>
          <a className="reason" href={wa('Hello KD Tours & Travels, I have a travel enquiry.')} {...newTab}><MessageCircle size={26} aria-hidden="true" /><h3>WhatsApp</h3><p>Message us your route, dates and group size.</p></a>
          <div className="reason"><MapPin size={26} aria-hidden="true" /><h3>Based in</h3><p>Meghpar – Kutch, Gujarat, India</p></div>
        </div>
        <p className="note"><a href={TEL_ALT}>Alternate number: {PHONE_ALT}</a></p>
      </section>
      <Contact />
      <Faq />
    </main>
  );
}
