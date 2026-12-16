import { CheckCheck } from 'lucide-react';
import { newTab, photo } from '../../data/site';
import Photo from './Photo';

type Shot = ReturnType<typeof photo> & { alt: string };

/** Ticked list beside two staggered photos. */
export default function Feature({ id, title, lead, items, shots }: { id: string; title: string; lead: string; items: string[]; shots: Shot[] }) {
  return (
    <section className="section feature" id={id} aria-labelledby={`${id}-title`}>
      <div className="container feature-grid">
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className="lead">{lead}</p>
          <ul>
            {items.map((item) => <li key={item}><CheckCheck size={18} aria-hidden="true" />{item}</li>)}
          </ul>
          <a className="btn" href="#contact">Contact Us</a>
        </div>
        <div className="shots">
          {shots.map((s) => (
            <figure key={s.src}>
              <Photo src={s.src} alt={s.alt} />
              <a className="credit" href={s.credit} {...newTab}>Photo: Wikimedia Commons</a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
