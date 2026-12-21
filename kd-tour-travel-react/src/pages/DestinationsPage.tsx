import { Backpack, CalendarDays, Camera, Check, Compass, Lightbulb, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { enquire, newTab } from '../data/site';
import { places, type Place } from '../data/places';
import { servicePath } from '../data/pages';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/layout/PageHero';
import Photo from '../components/common/Photo';
import CtaBand from '../components/common/CtaBand';

type Guide = { duration: string; timing: string; experience: string; tip: string };
const guides: Record<string, Guide> = {
  'great-rann-of-kutch': { duration: 'Half day to 1 day', timing: 'Dry-season days; check festival dates and access before travel.', experience: 'Plan a relaxed drive to Dhordo, time at the salt flats and a sunset stop.', tip: 'Carry water, sun protection and a light layer for the evening. Confirm permits and entry arrangements before departure.' },
  'white-desert': { duration: 'Half day', timing: 'The dry season; sunset and moon-viewing depend on conditions and access.', experience: 'Arrive with enough daylight to enjoy the changing colours, then allow time for the return drive.', tip: 'The open salt landscape has little shade. Carry water, sun protection and check current entry rules.' },
  bhuj: { duration: '1 full day', timing: 'Throughout the year; plan outdoor sightseeing around the local weather.', experience: 'Combine the old-city heritage sights with local craft markets and an unhurried meal stop.', tip: 'Keep time for traffic and site opening hours. Ask before photographing people or inside heritage spaces.' },
  mandvi: { duration: 'Half day to 1 day', timing: 'Choose a day with comfortable coastal weather; check beach and palace access.', experience: 'Pair beach time with the town’s shipbuilding heritage or a visit to Vijay Vilas Palace.', tip: 'Carry sun protection and water. Follow local beach safety guidance and check palace timings before setting out.' },
  'kala-dungar': { duration: 'Half day', timing: 'Clear-weather hours give the best chance of wide views.', experience: 'Make this a scenic drive and combine it with the White Rann if time and road conditions allow.', tip: 'Carry water, wear comfortable shoes and allow extra time for the hill road. Avoid rushing after dark.' },
  'aina-mahal': { duration: '1–2 hours', timing: 'During the palace’s published visitor hours; verify before arrival.', experience: 'Explore the palace at an easy pace and pair it with nearby Bhuj heritage sights.', tip: 'Check opening days and ticket arrangements. Respect photography restrictions and heritage interiors.' },
  'vijay-vilas-palace': { duration: '2–3 hours', timing: 'Choose comfortable daylight hours and confirm visitor access.', experience: 'Combine the palace visit with Mandvi for a relaxed coastal day.', tip: 'Check current entry timings and photography rules. Carry water and sun protection for the outdoor areas.' },
  'pashupatinath-nepal': { duration: '1 day in Kathmandu', timing: 'Check temple schedules, local festivals and current travel conditions.', experience: 'Keep a dedicated visit window for the temple complex and plan other Kathmandu stops separately.', tip: 'Carry valid travel documents for the Nepal journey, dress respectfully and follow temple access rules.' },
  'boudhanath-nepal': { duration: '2–3 hours', timing: 'Throughout the year; check local events and access before visiting.', experience: 'Combine the stupa walk with nearby monasteries and a relaxed Kathmandu sightseeing day.', tip: 'Walk clockwise around the stupa, dress respectfully and follow local photography guidance.' },
  'pokhara-nepal': { duration: '1–2 days', timing: 'Clear-weather periods offer the best chance of mountain views; conditions vary by season.', experience: 'Enjoy Phewa Lake, the lakeside area and nearby viewpoints at an unhurried pace.', tip: 'Allow extra time for road transfers and check local weather before booking outdoor activities.' },
  'lumbini-nepal': { duration: 'Half day to 1 day', timing: 'Throughout the year; check monastery and site access arrangements.', experience: 'Visit the Maya Devi Temple, sacred garden and international monastery zone.', tip: 'Dress respectfully, follow quiet-zone guidance and allow time for walking around the large site.' },
  'chitwan-nepal': { duration: '2–3 days', timing: 'Wildlife and park activities vary by season and local conservation rules.', experience: 'Plan guided nature activities with authorised local operators and time to enjoy the park region.', tip: 'Wildlife sightings are not guaranteed. Follow guide instructions and keep a respectful distance from animals.' },
  'nagarkot-nepal': { duration: 'Half day or 1 night', timing: 'Choose a forecast with clear skies for the best chance of Himalayan views.', experience: 'Stay overnight if you want to try for a sunrise view over the mountains.', tip: 'Mountain visibility depends on weather; carry a warm layer for early mornings.' },
  chhapaiya: { duration: '2–3 days including onward travel planning', timing: 'Coordinate with temple events, group dates and the wider journey.', experience: 'Allow time for darshan and the associated pilgrimage places without compressing the travel days.', tip: 'Confirm group size, accommodation, temple timings and the route before departure; keep essential medicines and documents handy.' },
  kedarnath: { duration: 'Multi-day yatra', timing: 'Only during the officially announced pilgrimage season; check weather and route advisories.', experience: 'Build in acclimatisation, registration and buffer time for the mountain journey and final trek/local transfer.', tip: 'Check official registration, health guidance, weather and route status. Pack warm layers, rain protection and sturdy walking footwear.' },
  badrinath: { duration: 'Multi-day yatra', timing: 'During the officially announced temple season; verify road and weather advisories.', experience: 'Plan the mountain drive with overnight breaks and enough time for darshan.', tip: 'Mountain roads can change quickly. Carry warm layers, personal medicines and keep buffer time in the itinerary.' },
  gangotri: { duration: 'Multi-day yatra', timing: 'During the officially announced temple season; confirm local conditions.', experience: 'Allow time for the mountain drive, temple visit and a comfortable return or onward journey.', tip: 'Carry warm clothing, water and personal medicines. Check road conditions and local advisories before travel.' },
  yamunotri: { duration: 'Multi-day yatra', timing: 'During the officially announced temple season; confirm trek and weather conditions.', experience: 'Plan the approach with a realistic walking pace and rest breaks for the final stretch.', tip: 'Check official registration and local arrangements. Wear sturdy footwear, carry rain protection and avoid rushing the trek.' },
};

function PlaceBlock({ p, i }: { p: Place; i: number }) {
  const svc = ({ 'pashupatinath-nepal': 'Nepal Yatra', 'boudhanath-nepal': 'Nepal Yatra', 'pokhara-nepal': 'Nepal Yatra', 'lumbini-nepal': 'Nepal Yatra', 'chitwan-nepal': 'Nepal Yatra', 'nagarkot-nepal': 'Nepal Yatra', chhapaiya: 'Chhapaiya Dham Yatra', kedarnath: 'Chardham Yatra', badrinath: 'Chardham Yatra', gangotri: 'Chardham Yatra', yamunotri: 'Chardham Yatra' } as Record<string, string>)[p.id] ?? 'Kutch Tour Package';
  const guide = guides[p.id];
  return (
    <article className={i % 2 ? 'place place-full flip' : 'place place-full'} id={p.id}>
      <figure className="place-photo">
        {p.img ? (
          <>
            <Photo src={p.img.src} alt={p.img.alt} />
            <a className="credit" href={p.img.credit} {...newTab} aria-label={`Photo credit and licence for ${p.title}`}>Photo: Wikimedia Commons</a>
          </>
        ) : (
          <div className="place-fallback" role="img" aria-label={`${p.title}, ${p.region}`}><MapPin size={44} aria-hidden="true" /><span>{p.title}</span></div>
        )}
      </figure>
      <div className="place-copy">
        <p className="place-region"><MapPin size={15} aria-hidden="true" /> {p.region}</p>
        <h3>{p.title}</h3>
        <p className="lead">{p.text}</p>
        <ul className="ticks">{p.points.map((f) => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}</ul>
        <div className="row">
          <a className="btn btn-green" href={enquire(`a trip to ${p.title}`)} {...newTab}><MessageCircle size={17} aria-hidden="true" /> Plan This Trip</a>
          <Link className="btn btn-ink" to={servicePath(svc)}>{svc}</Link>
        </div>
      </div>
      <section className="place-extra trip-guide" aria-label={`Trip guide for ${p.title}`}>
        <div className="trip-guide-head">
          <span className="trip-kicker"><Compass size={14} /> THE KD TRIP GUIDE</span>
          <h4>Make the most of your visit</h4>
          <p>A few thoughtful details to help you plan a smoother, more memorable journey.</p>
        </div>
        <div className="trip-facts">
          <div className="trip-fact"><span><CalendarDays size={17} /> Suggested time</span><strong>{guide.duration}</strong></div>
          <div className="trip-fact"><span><Camera size={17} /> When to plan</span><strong>{guide.timing}</strong></div>
          <div className="trip-fact"><span><Compass size={17} /> Make it memorable</span><strong>{guide.experience}</strong></div>
          <div className="trip-fact trip-tip"><span><Lightbulb size={17} /> Local travel tips</span><strong>{guide.tip}</strong></div>
        </div>
        <div className="trip-highlights">
          <h5><Backpack size={17} /> Your visit checklist</h5>
          <ul>{p.points.slice(0, 4).map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul>
          <p className="trip-note">Suggested timings are planning guidance, not fixed schedules. Site access, permits, weather and transport conditions can change; our team confirms the latest details when you enquire.</p>
        </div>
      </section>
    </article>
  );
}

export default function DestinationsPage() {
  usePageMeta('Destinations in Kutch, Nepal and India | KD Tours & Travels', 'Explore Kutch destinations and Nepal and India yatra places with curated trip guides, travel tips and itinerary planning by KD Tours & Travels.');
  const kutch = places.filter((p) => p.group === 'kutch');
  const yatra = places.filter((p) => p.group === 'yatra');
  return (
    <main id="main">
      <PageHero title="Destinations" lead="Discover Kutch and sacred yatra destinations with thoughtful travel guides, practical tips and journeys planned around you." bg="Rann of Kutch - White Desert.jpg" trail={[{ label: 'Destinations' }]} />
      <nav className="chips" aria-label="Jump to a place">
        <div className="container">
          {places.map((p) => <a key={p.id} href={`#${p.id}`}>{p.title.split(',')[0]}</a>)}
        </div>
      </nav>
      <section className="section">
        <div className="container places">
          <header className="head"><h2>Explore Kutch</h2><p>White salt deserts, coastal escapes, hilltop views and royal heritage. Find the right pace for your Kutch journey.</p></header>
          {kutch.map((p, i) => <PlaceBlock key={p.id} p={p} i={i} />)}
        </div>
      </section>
      <section className="section tinted">
        <div className="container places">
          <header className="head"><h2>Yatra Destinations</h2><p>Meaningful pilgrimage journeys across Nepal and India, with time to travel comfortably and plan each stage.</p></header>
          {yatra.map((p, i) => <PlaceBlock key={p.id} p={p} i={i} />)}
        </div>
      </section>
      <CtaBand title="Let’s plan a journey worth remembering" text="Share your dates, group size and places on your list. Our team will help shape a comfortable itinerary." subject="a trip" />
    </main>
  );
}
