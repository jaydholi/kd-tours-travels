import SectionHead from '../common/SectionHead';

const steps = [
  ['Share your route', 'Pickup, drop and travel date.'],
  ['Choose a vehicle', 'Car, SUV, Traveller, Urbania or mini bus.'],
  ['Confirm on WhatsApp', 'We reply with availability and fare.'],
  ['Enjoy the journey', 'Travel comfortably with KD.'],
];

export default function Steps() {
  return (
    <section className="section tinted" aria-labelledby="steps-title">
      <div className="container">
        <SectionHead id="steps-title" title="Book Your Trip in" accent="Four Simple Steps" text="No app download and no account needed." />
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <li className="card" key={title}>
              <span className="step-no">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
