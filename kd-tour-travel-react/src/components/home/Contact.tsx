import { useState, type FormEvent } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { services, wa, newTab, TEL_MAIN, TEL_ALT, PHONE_MAIN, PHONE_ALT } from '../../data/site';

export default function Contact() {
  const [form, setForm] = useState({ name: '', mobile: '', service: services[0].title, details: '' });
  const bind = (key: keyof typeof form) => ({
    name: key,
    value: form[key],
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  const send = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      'Hello KD Tours & Travels, I would like to enquire about a trip.',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile || 'Not provided'}`,
      `Service: ${form.service}`,
      `Details: ${form.details || 'Please contact me.'}`,
    ].join('\n');
    window.open(wa(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <h2 id="contact-title">Your Kutch Journey Starts Here.</h2>
          <p className="lead">
            Planning a trip to Bhuj, Kutch or anywhere in Gujarat? Contact KD Tours &amp; Travels and let us help you plan your
            journey.
          </p>
          <div className="actions">
            <a className="btn btn-dark" href={TEL_MAIN}><Phone size={18} aria-hidden="true" /> Call Now</a>
            <a className="btn btn-white" href={wa('Hello KD Tours & Travels, I have a travel enquiry.')} {...newTab}>
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp Us
            </a>
          </div>
          <address>
            Contact: Chandrakant<br />
            <a href={TEL_MAIN}>{PHONE_MAIN}</a> (phone and WhatsApp)<br />
            <a href={TEL_ALT}>{PHONE_ALT}</a> (alternate)<br />
            Meghpar – Kutch, Gujarat, India
          </address>
        </div>
        <form className="enquiry" onSubmit={send}>
          <label>Your name<input {...bind('name')} autoComplete="name" required /></label>
          <label>Mobile number<input {...bind('mobile')} type="tel" autoComplete="tel" /></label>
          <label>
            Service required
            <select {...bind('service')}>
              {services.map((s) => <option key={s.title}>{s.title}</option>)}
            </select>
          </label>
          <label>Trip details<textarea {...bind('details')} placeholder="Travel date, destination, number of travellers" /></label>
          <button className="btn btn-orange" type="submit">Send Enquiry on WhatsApp</button>
          <small>Your enquiry opens in WhatsApp. No payment is collected on this website.</small>
        </form>
      </div>
    </section>
  );
}
