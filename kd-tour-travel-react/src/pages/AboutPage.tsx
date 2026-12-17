import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, HeartHandshake, MapPinned, MessageCircle, ShieldCheck, Sparkles, Users, WalletCards } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Stats from '../components/common/Stats';
import Photo from '../components/common/Photo';
import { newTab, photo, wa } from '../data/site';

const values = [
  { Icon: Compass, title: 'Local knowledge', text: 'Based in Meghpar, we help travellers discover Bhuj, Kutch and the wider Gujarat region.' },
  { Icon: ShieldCheck, title: 'Care at every step', text: 'We focus on clear communication, practical planning and a comfortable journey.' },
  { Icon: Users, title: 'Travel for every group', text: 'From individual transfers to family holidays and larger group journeys.' },
  { Icon: HeartHandshake, title: 'A human touch', text: 'Speak directly with our team to discuss your route, timing and requirements.' },
];

const steps = [
  ['Tell us your plan', 'Share your destination, travel dates, group size and the kind of journey you have in mind.'],
  ['Choose the right option', 'We help you explore suitable vehicle and travel-service options for your requirements.'],
  ['Confirm the details', 'Review the route, schedule and arrangements with our team before your journey.'],
];

export default function AboutPage() {
  usePageMeta('About KD Tours & Travels | Meghpar – Kutch', 'Get to know KD Tours & Travels, your local travel planning and vehicle assistance team for Bhuj, Kutch and Gujarat.');
  const heritage = photo('Aina Mahal 01.jpg', 1100);
  const coast = photo('Vijay Vilas Palace Mandvi 02.jpg', 900);

  return (
    <main id="main" className="about-page">
      <PageHero title="Travel feels better when every detail is cared for." lead="Meet KD Tours & Travels — a local travel team helping you explore Bhuj, Kutch and Gujarat with confidence." bg="Aina Mahal 01.jpg" trail={[{ label: 'About' }]} />

      <section className="section about-story" aria-labelledby="about-story-title">
        <div className="container about-story-grid">
          <div className="about-story-copy">
            <span className="about-kicker"><Sparkles size={15} aria-hidden="true" /> THE STORY BEHIND THE JOURNEY</span>
            <h2 id="about-story-title">Rooted in Kutch.<br /><span>Ready for the road.</span></h2>
            <p className="about-story-lead">KD Tours &amp; Travels is based in Meghpar, Kutch, serving travellers looking for dependable transport and thoughtful trip arrangements.</p>
            <p>Whether you are visiting the White Rann, discovering Bhuj’s heritage, spending time along the Mandvi coast or travelling farther across Gujarat, our aim is to make the journey simpler to plan. We bring vehicle options and travel assistance together, so you can focus on the experience ahead.</p>
            <div className="about-story-actions">
              <Link className="btn" to="/services">Explore our services <ArrowRight size={17} /></Link>
              <a className="about-inline-link" href={wa('Hello KD Tours & Travels, I would like to know more about your travel services.')} {...newTab}>Talk to our team <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="about-photo-stack">
            <figure className="about-photo-main"><Photo src={heritage.src} alt="Aina Mahal, a heritage palace in Bhuj" /><figcaption>Discover the heritage of Bhuj</figcaption></figure>
            <figure className="about-photo-small"><Photo src={coast.src} alt="Vijay Vilas Palace near Mandvi" /><figcaption>Explore the Kutch coastline</figcaption></figure>
            <span className="about-photo-stamp"><MapPinned size={18} /> MEGHPAR · KUTCH</span>
          </div>
        </div>
      </section>

      <Stats />

      <section className="section about-values" aria-labelledby="about-values-title">
        <div className="container">
          <header className="head about-head"><span className="about-kicker">WHAT MATTERS TO US</span><h2 id="about-values-title">Good journeys start with good care.</h2><p>Our approach is straightforward: listen carefully, plan practically and help you travel with greater peace of mind.</p></header>
          <div className="about-values-grid">
            {values.map(({ Icon, title, text }, index) => <article className="about-value-card" key={title}><div className="about-value-top"><span>0{index + 1}</span><Icon size={24} aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section about-process" aria-labelledby="about-process-title">
        <div className="container about-process-grid">
          <div className="about-process-intro"><span className="about-kicker">A SIMPLE WAY TO GET STARTED</span><h2 id="about-process-title">From first message to the open road.</h2><p>Tell us what you need. We’ll help you work through the travel details with a clear, personal conversation.</p><Link className="about-inline-link" to="/contact">Send an enquiry <ArrowUpRight size={16} /></Link></div>
          <ol className="about-steps">{steps.map(([title, text], index) => <li key={title}><span className="about-step-no">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowRight className="about-step-arrow" size={19} aria-hidden="true" /></li>)}</ol>
        </div>
      </section>

      <section className="about-faq section" aria-labelledby="about-faq-title">
        <div className="container about-faq-grid">
          <div><span className="about-kicker">A FEW QUICK ANSWERS</span><h2 id="about-faq-title">Planning your trip?</h2><p>Here are a few useful details before you get in touch.</p><Link className="btn btn-ink" to="/contact">Contact KD Tours <ArrowRight size={17} /></Link></div>
          <div className="about-faq-list">
            <details><summary>Where is KD Tours &amp; Travels based?</summary><p>We are based in Meghpar, Kutch, Gujarat, and help arrange travel around Bhuj, Kutch and other destinations.</p></details>
            <details><summary>What kind of travel can you arrange?</summary><p>Our services include car rental, self-drive cars, Tempo Traveller, Force Urbania, mini bus, one-way taxi, tour packages and group travel.</p></details>
            <details><summary>Can I ask for a customised travel plan?</summary><p>Yes. Share your route, dates, group size and preferences with our team so we can discuss suitable arrangements.</p></details>
            <details><summary>How do I get started?</summary><p>Call or message us with your travel requirements, or use the enquiry form on our contact page.</p></details>
          </div>
        </div>
      </section>

      <section className="about-final-cta" aria-labelledby="about-cta-title"><div className="container about-final-inner"><div><span className="about-kicker">YOUR NEXT JOURNEY STARTS HERE</span><h2 id="about-cta-title">Let’s make the road part of the experience.</h2><p>Tell us where you’d like to go. We’ll help you take the next step.</p></div><div className="about-final-actions"><Link className="btn" to="/contact">Plan your journey <ArrowRight size={17} /></Link><a className="btn btn-green" href={wa('Hello KD Tours & Travels, I would like help planning a journey.')} {...newTab}><MessageCircle size={17} /> WhatsApp us</a></div></div></section>
    </main>
  );
}
