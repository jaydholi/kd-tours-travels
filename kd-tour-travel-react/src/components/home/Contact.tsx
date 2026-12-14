import { useState, type FormEvent } from 'react';
import { MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { services, photo, wa, newTab, TEL_MAIN, TEL_ALT, PHONE_MAIN, PHONE_ALT } from '../../data/site';
import Photo from '../common/Photo';
import SectionHead from '../common/SectionHead';

const desert = photo('White salt desert at Rann of Kutch.jpg', 2000);
const trips = ['One Way', 'Round Trip', 'Local Rental', 'Tour Package'];

export default function Contact() {
  const [trip, setTrip] = useState(trips[0]);
  const [form, setForm] = useState({ pickup: '', drop: '', date: '', time: '', name: '', mobile: '', service: services[0].title });
  const bind = (key: keyof typeof form) => ({
    name: key,
    value: form[key],
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  const send = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      'Hello KD Tours & Travels, I would like to book a trip.',
      `Trip type: ${trip}`,
      `Service: ${form.service}`,
      `Pickup: ${form.pickup}`,
      `Drop: ${form.drop || 'To be discussed'}`,
      `Date: ${form.date || 'To be discussed'} ${form.time}`.trim(),
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
    ].join('\n');
    window.open(wa(message), '_blank', 'noopener,noreferrer');
  };

  const cards = [
    [Phone, 'Call or WhatsApp', <a href={TEL_MAIN}>{PHONE_MAIN}</a>],
    [Phone, 'Alternate number', <a href={TEL_ALT}>{PHONE_ALT}</a>],
    [User, 'Contact person', 'Chandrakant'],
    [MessageCircle, 'WhatsApp booking', <a href={wa('Hello KD Tours & Travels, I have a travel enquiry.')} {...newTab}>Send us your route</a>],
    [MapPin, 'Location', 'Meghpar – Kutch, Gujarat, India'],
  ] as const;

  return (
    <section className="section inquiry" id="contact" aria-labelledby="contact-title">
      <Photo src={desert.src} alt="White salt desert of Kutch" />
      <a className="credit inquiry-credit" href={desert.credit} {...newTab}>Photo: Wikimedia Commons</a>
      <div className="container">
        <SectionHead id="contact-title" title="Your Kutch Journey" accent="Starts Here." text="Planning a trip to Bhuj, Kutch or anywhere in Gujarat? Contact KD Tours & Travels and let us help you plan your journey." />
        <div className="split contact">
          <ul className="contact-cards">
            {cards.map(([Icon, label, value]) => (
              <li className="card" key={label}>
                <span className="icon"><Icon size={20} aria-hidden="true" /></span>
                <div><span>{label}</span><strong>{value}</strong></div>
              </li>
            ))}
          </ul>
          <form className="card booking" onSubmit={send}>
            <div className="tabs" role="group" aria-label="Trip type">
              {trips.map((t) => (
                <button type="button" key={t} aria-pressed={trip === t} onClick={() => setTrip(t)}>{t}</button>
              ))}
            </div>
            <label>Pickup city<input {...bind('pickup')} placeholder="Bhuj" required /></label>
            <label>Drop city<input {...bind('drop')} placeholder="Ahmedabad" /></label>
            <label>Pickup date<input {...bind('date')} type="date" /></label>
            <label>Pickup time<input {...bind('time')} type="time" /></label>
            <label>Your name<input {...bind('name')} autoComplete="name" required /></label>
            <label>Mobile number<input {...bind('mobile')} type="tel" autoComplete="tel" required /></label>
            <label className="wide">
              Service
              <select {...bind('service')}>{services.map((s) => <option key={s.title}>{s.title}</option>)}</select>
            </label>
            <button className="btn btn-green wide" type="submit"><MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp</button>
            <small className="wide">Your enquiry opens in WhatsApp. No payment is collected on this website.</small>
          </form>
        </div>
      </div>
    </section>
  );
}
