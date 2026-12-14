const points = [
  ['Comfortable journeys', 'Vehicle options chosen around your route and the people travelling.'],
  ['Reliable travel assistance', 'Speak directly with us to plan your dates, pickup and stops.'],
  ['Local Kutch knowledge', 'Based in Meghpar, Kutch, and at home on the roads around Bhuj.'],
  ['Individuals, families and groups', 'From a single seat in a car to a group travelling together.'],
];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <h2 id="about-title">Travel With Confidence. Explore Without Limits.</h2>
          <p className="lead">
            Greetings from KD Tours &amp; Travels! We provide travel services across Bhuj, Kutch and Gujarat, and our goal is a
            comfortable, safe and reliable trip that you remember well.
          </p>
        </div>
        <ul className="ruled">
          {points.map(([title, text]) => (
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
