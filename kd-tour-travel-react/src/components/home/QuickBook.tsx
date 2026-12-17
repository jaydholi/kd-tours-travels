import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { services, wa } from '../../data/site';

/** Glass booking bar that overlaps the hero and sends the details to WhatsApp. */
export default function QuickBook() {
  const [f, setF] = useState({ from: '', to: '', date: '', service: services[0].title });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }));
  const go = (e: FormEvent) => {
    e.preventDefault();
    const msg = [`Hello KD Tours & Travels, I would like to enquire about ${f.service}.`, `From: ${f.from || 'To be discussed'}`, `To: ${f.to || 'To be discussed'}`, `Date: ${f.date || 'To be discussed'}`].join('\n');
    window.open(wa(msg), '_blank', 'noopener,noreferrer');
  };
  return (
    <section className="qb-wrap" aria-label="Quick booking">
      <form className="qb container" onSubmit={go}>
        <label>From<input value={f.from} onChange={set('from')} placeholder="Pickup place" autoComplete="off" /></label>
        <label>To<input value={f.to} onChange={set('to')} placeholder="Destination" autoComplete="off" /></label>
        <label>Date<input type="date" value={f.date} onChange={set('date')} /></label>
        <label>Service
          <select value={f.service} onChange={set('service')}>{services.map((s) => <option key={s.title}>{s.title}</option>)}</select>
        </label>
        <button className="btn btn-green" type="submit"><MessageCircle size={18} aria-hidden="true" /> Enquire Now</button>
      </form>
    </section>
  );
}
