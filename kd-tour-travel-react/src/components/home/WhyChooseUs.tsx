import { Armchair, Compass, MessageCircle, ShieldCheck, Users } from 'lucide-react';

const reasons = [
  [Armchair, 'Comfortable Travel', 'A vehicle matched to your journey and the people travelling.'],
  [ShieldCheck, 'Reliable Service', 'Safe, dependable travel is the goal of every trip we arrange.'],
  [Compass, 'Local Kutch Expertise', 'Based in Meghpar, we help plan trips around Bhuj and Kutch.'],
  [Users, 'Individual and Group Travel', 'Solo travellers, families and larger groups are welcome.'],
  [MessageCircle, 'Convenient Enquiries', 'Call, message on WhatsApp or use the inquiry form.'],
] as const;

export default function WhyChooseUs() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container">
        <header className="head"><h2 id="why-title">Why Choose Us</h2></header>
        <ul className="reasons">
          {reasons.map(([Icon, title, text]) => (
            <li className="reason" key={title}>
              <Icon size={26} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
