import { Compass, MessageCircle, ShieldCheck, Users, Armchair, MapPin } from 'lucide-react';
import SectionHead from '../common/SectionHead';

const reasons = [
  [Armchair, 'Comfortable Travel', 'A vehicle matched to your journey and the number of people in it.'],
  [ShieldCheck, 'Reliable Service', 'Safe, dependable travel is the goal of every trip we arrange.'],
  [MapPin, 'Local Kutch Expertise', 'We are based in Meghpar and help plan trips around Bhuj and Kutch.'],
  [Users, 'Individual and Group Travel', 'Solo travellers, families and larger groups are all welcome.'],
  [MessageCircle, 'Convenient Enquiries', 'Call, send a WhatsApp message or use the booking form.'],
  [Compass, 'Trip Planning Help', 'Ask us about routes, tour packages and Rann Utsav travel.'],
] as const;

export default function WhyChooseUs() {
  return (
    <section className="section tinted" aria-labelledby="why-title">
      <div className="container">
        <SectionHead id="why-title" title="Why Travellers" accent="Choose Us" text="Travel With Confidence. Explore Without Limits." />
        <ul className="grid-3 reasons">
          {reasons.map(([Icon, title, text]) => (
            <li className="card" key={title}>
              <span className="icon"><Icon size={22} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
