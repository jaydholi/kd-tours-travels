import { useEffect, useState, type FormEvent } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { newTab, services, wa, TEL_MAIN, TEL_ALT, PHONE_MAIN, PHONE_ALT } from '../../data/site';
import Parallax from '../common/Parallax';
import Photo from '../common/Photo';
const inquiryBg = '/Kutch-contact-card.jpeg';

export default function Contact({ initialService = '' }: { initialService?: string }) {
  const [form, setForm] = useState({ service: initialService, date: '', name: '', mobile: '' });
  useEffect(() => {
    setForm((current) => ({ ...current, service: initialService }));
  }, [initialService]);
  const bind = (key: keyof typeof form) => ({
    name: key,
    value: form[key],
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  const send = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      'Hello KD Tours & Travels, I would like a quote.',
      `Service: ${form.service}`,
      `From date: ${form.date || 'To be discussed'}`,
      `Name: ${form.name}`,
      `Contact number: ${form.mobile}`,
    ].join('\n');
    window.open(wa(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="inquiry" id="contact" aria-labelledby="contact-title">
      <Parallax><Photo src={inquiryBg} alt="" /></Parallax>
      <div className="container inquiry-grid">
        <div className="cta-copy">
          <h2 id="contact-title">Your Kutch Journey Starts Here.</h2>
          <p>Planning a trip to Bhuj, Kutch or anywhere in Gujarat? Contact KD Tours &amp; Travels and let us help you plan your journey. We look forward to serving you and providing a fantastic travel experience.</p>
          <div className="cta-actions">
            <a className="btn" href={TEL_MAIN}><Phone size={17} aria-hidden="true" /> Call Now</a>
            <a className="btn btn-green" href={wa('Hello KD Tours & Travels, I have a travel enquiry.')} {...newTab}><MessageCircle size={17} aria-hidden="true" /> WhatsApp Us</a>
          </div>
          <address>Chandrakant<br /><a href={TEL_MAIN}>{PHONE_MAIN}</a> · <a href={TEL_ALT}>{PHONE_ALT}</a><br />Meghpar – Kutch, Gujarat, India</address>
        </div>
        <form className="quick" onSubmit={send}>
          <h3>Quick Inquiry</h3>
          <p>Tell us your requirement and get quick information from KD Tours &amp; Travels.</p>
          <label>
            I need a
            <select {...bind('service')} required>
              <option value="">Select an option</option>
              {services.map((s) => <option key={s.title}>{s.title}</option>)}
            </select>
          </label>
          <label>From date<input {...bind('date')} type="date" /></label>
          <label className="wide">Your name<input {...bind('name')} autoComplete="name" required /></label>
          <label className="wide">Contact number<input {...bind('mobile')} type="tel" autoComplete="tel" placeholder="+91" required /></label>
          <button className="btn btn-ink" type="submit"><MessageCircle size={17} aria-hidden="true" /> Get Instant Quote</button>
        </form>
      </div>
    </section>
  );
}