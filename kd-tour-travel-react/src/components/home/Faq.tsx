import SectionHead from '../common/SectionHead';

const faqs = [
  ['How do I book a trip?', 'Fill in the booking form, send a WhatsApp message or call +91 76218 13464.'],
  ['Which areas do you serve?', 'Bhuj, Kutch and destinations across Gujarat.'],
  ['Do you offer self drive cars?', 'Yes. Self Drive Car is one of our services. Ask us about availability and requirements.'],
  ['Can you arrange vehicles for a group?', 'Yes. We offer Tempo Traveller, Force Urbania, mini bus and group booking.'],
  ['Do you help with Rann Utsav?', 'Yes. We assist with Rann Utsav booking and travel. Contact us for current details.'],
  ['How do I know the fare?', 'Share your route, dates and vehicle choice, and we will confirm the fare before you book.'],
];

export default function Faq() {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container faq">
        <SectionHead id="faq-title" title="Questions You Might" accent="Want to Ask" text="Still unsure? Send us a message on WhatsApp." />
        {faqs.map(([q, a]) => (
          <details className="card" key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
