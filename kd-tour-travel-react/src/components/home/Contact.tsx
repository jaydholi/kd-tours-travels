import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { newTab, photo, services, wa } from '../../data/site';
import Photo from '../common/Photo';

const desert = photo('Sunset at Rann of Kutch, Dhordo, Gujarat.jpg', 2000);

export default function Contact() {
  const [form, setForm] = useState({ service: '', date: '', name: '', mobile: '' });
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
      <Photo src={desert.src} alt="Sunset over the Rann of Kutch at Dhordo" />
      <div className="container">
        <form className="quick" onSubmit={send}>
          <h2 id="contact-title">Quick Inquiry</h2>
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
      <a className="credit inquiry-credit" href={desert.credit} {...newTab}>Photo: Wikimedia Commons</a>
    </section>
  );
}
