const reasons = [
  ['Comfortable Travel', 'A vehicle matched to your journey and the number of people in it.'],
  ['Reliable Service', 'Safe, dependable travel is the goal of every trip we arrange.'],
  ['Local Kutch Expertise', 'We are based in Meghpar and help plan trips around Bhuj and Kutch.'],
  ['Individual and Group Travel', 'Solo travellers, families and larger groups are all welcome.'],
  ['Convenient Enquiries', 'Call, send a WhatsApp message or use the short form below.'],
];

export default function WhyChooseUs() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container">
        <header className="section-head">
          <h2 id="why-title">Why Choose Us</h2>
        </header>
        <ul className="why-list">
          {reasons.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
