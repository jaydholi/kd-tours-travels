import { useState, type FormEvent } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { newTab, PHONE_MAIN, TEL_MAIN, wa } from '../../data/site';

/** Short enquiry card that opens WhatsApp with the details filled in. */
export default function EnquiryCard({ subject }: { subject: string }) {
  const [f, setF] = useState({ name: '', date: '', people: '' });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }));
  const send = (e: FormEvent) => {
    e.preventDefault();
    window.open(wa([`Hello KD Tours & Travels, I would like to enquire about ${subject}.`, `Name: ${f.name}`, `Date: ${f.date || 'To be discussed'}`, `Travellers: ${f.people || 'To be discussed'}`].join('\n')), '_blank', 'noopener,noreferrer');
  };
  return (
    <form className="enq" onSubmit={send}>
      <h3>Quick enquiry</h3>
      <a className="enq-call" href={TEL_MAIN}><Phone size={16} aria-hidden="true" /> {PHONE_MAIN}</a>
      <label>Your name<input value={f.name} onChange={set('name')} autoComplete="name" required /></label>
      <label>Travel date<input type="date" value={f.date} onChange={set('date')} /></label>
      <label>Number of travellers<input inputMode="numeric" value={f.people} onChange={set('people')} /></label>
      <button className="btn btn-green" type="submit"><MessageCircle size={17} aria-hidden="true" /> Send on WhatsApp</button>
      <a className="note" href={wa(`Hello KD Tours & Travels, I would like to enquire about ${subject}.`)} {...newTab}>Or open WhatsApp directly</a>
    </form>
  );
}
