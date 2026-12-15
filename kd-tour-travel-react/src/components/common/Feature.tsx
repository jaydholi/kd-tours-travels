import { CheckCheck } from 'lucide-react';
import { newTab, photo } from '../../data/site';
import Photo from './Photo';

type Shot = ReturnType<typeof photo> & { alt: string };
type Props = { id: string; title: string; items: string[]; shots: Shot[]; reverse?: boolean; cta?: boolean };

/** Ticked list beside two staggered photos. */
export default function Feature({ id, title, items, shots, reverse, cta }: Props) {
  return (
    <section className={reverse ? 'section feature reverse' : 'section feature'} id={id} aria-labelledby={`${id}-title`}>
      <div className="container feature-grid">
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <ul>
            {items.map((item) => <li key={item}><CheckCheck size={18} aria-hidden="true" />{item}</li>)}
          </ul>
          {cta && <a className="btn" href="#contact">Contact Us</a>}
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
