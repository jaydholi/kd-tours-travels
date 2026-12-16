export type FaqItem = { q: string; a: string };

export const generalFaq: FaqItem[] = [
  { q: 'How do I book?', a: 'Call +91 76218 13464 or message us on WhatsApp with your route, dates and group size. We confirm the details with you directly.' },
  { q: 'Which areas do you cover?', a: 'KD Tours & Travels is based in Meghpar, Kutch, and arranges travel around Bhuj, Kutch and Gujarat. Yatra travel such as Chhapaiya, Nepal and Chardham is also available on request.' },
  { q: 'How much does it cost?', a: 'Rates depend on the vehicle, route and dates, so we share them when you enquire rather than fixing them on the website.' },
  { q: 'Can I change my plan after enquiring?', a: 'Tell us what has changed and we will work out the options with you.' },
];

/** Accessible accordion using native details elements. */
export default function Faq({ items = generalFaq, title = 'Common questions' }: { items?: FaqItem[]; title?: string }) {
  return (
    <section className="section tinted" aria-labelledby="faq-title">
      <div className="container faq-wrap">
        <header className="head"><h2 id="faq-title">{title}</h2></header>
        <div className="faq">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
