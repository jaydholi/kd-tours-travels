import { useState } from 'react';
import { ArrowRight, BedDouble, CalendarDays, Check, Clock3, Moon, Music2, Sparkles, Utensils } from 'lucide-react';
import { enquire, newTab } from '../data/site';

const images = [
  { src: '/WHITE-RANN.png', alt: 'Wide view of the White Rann salt desert in Kutch' },
  { src: '/rann-kd.png', alt: 'Rann of Kutch desert landscape' },
];

const tariffs = [
  { name: 'Super Premium Tent', one: '₹9,900', two: '₹19,000', three: '₹27,500', extra: '₹5,250' },
  { name: 'Premium Tent', one: '₹8,900', two: '₹17,000', three: '₹25,000', extra: '—' },
  { name: 'Deluxe AC Swiss Cottage', one: '₹7,900', two: '₹15,500', three: '₹22,000', extra: '—' },
  { name: 'Non-AC Swiss Cottage', one: '₹5,900', two: '₹11,500', three: '₹16,000', extra: '₹4,250' },
  { name: 'Darbari Suite (4 Pax)', one: '₹70,000', two: '₹1,40,000', three: '₹2,10,000', extra: '₹7,750' },
  { name: 'Rajwadi Suite (2 Pax)', one: '₹35,000', two: '₹70,000', three: '₹1,05,000', extra: '—' },
];

const faq = [
  ['What stay durations are available?', 'The supplied package details cover 1-night, 2-night and 3-night stays at the Tent City.'],
  ['Are meals and cultural activities included?', 'The itinerary lists lunch, high tea, dinner, breakfast, cultural activities and access to several activity areas. Confirm the final inclusions for your selected dates when booking.'],
  ['Is transport from Bhuj included?', 'Fixed-time transfers from Bhuj Railway Station and Bhuj Airport are listed for Day 1. Departures are subject to change; individual transfers can be requested at an additional charge.'],
  ['Is sightseeing included?', 'The 2-night itinerary includes complimentary sightseeing at Smritivan Earthquake Museum in Bhuj after checkout, subject to the stated schedule. The museum is closed on Mondays.'],
  ['Are these rates inclusive of taxes?', 'No. The supplied rates are exclusive of taxes. Children below 6 years are complimentary, and single occupancy is 75% of the double-occupancy cost. Confirm the final payable amount before booking.'],
];

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <header className="ru-heading"><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</header>;
}

export default function RannUtsavPackage() {
  const [stay, setStay] = useState<'1' | '2' | '3'>('1');
  const extraDays = Number(stay) - 1;
  const departureDay = Number(stay) + 1;
  return <div className="rann-package">
    <section className="ru-intro section">
      <div className="container ru-intro-grid">
        <div className="ru-intro-copy">
          <span className="ru-eyebrow">THE WHITE DESERT · DHORDO · GUJARAT</span>
          <h2>Rann Utsav — experience the <em>White Desert</em> of Kutch.</h2>
          <p>Step into the breathtaking White Rann, where endless stretches of sparkling salt desert create a landscape unlike anywhere else. During Rann Utsav, the region comes alive with folk music and dance, Kutchi cuisine, local handicrafts, luxury tent accommodation and memorable desert experiences.</p>
          <p>From spectacular sunsets to the full moon illuminating the salt flats, Rann Utsav brings together the culture, hospitality and natural beauty of Kutch.</p>
          <a className="ru-primary-cta" href={enquire('Rann Utsav 2026–27 package')} {...newTab}>Plan my Rann Utsav stay <ArrowRight size={16}/></a>
        </div>
        <figure className="ru-feature-image"><img src={images[1].src} alt={images[1].alt} loading="lazy"/><figcaption>The White Rann of Kutch</figcaption></figure>
      </div>
    </section>

    <section className="ru-night section">
      <div className="container ru-night-grid">
        <figure><img src={images[0].src} alt={images[0].alt} loading="lazy"/></figure>
        <div><span className="ru-eyebrow">STAY UNDER THE DESERT SKY</span><h2>Stay close to the magic.</h2><p>Wake up to serene desert mornings and unwind in thoughtfully designed tent accommodation. Refined furnishings, warm hospitality and the atmosphere of the White Desert make the stay part of the experience.</p><div className="ru-pills"><span><Moon size={15}/> Moonlit desert</span><span><Utensils size={15}/> Kutchi cuisine</span><span><Music2 size={15}/> Cultural experiences</span></div></div>
      </div>
    </section>

    <section className="section ru-gallery">
      <div className="container">
        <SectionTitle eyebrow="A GLIMPSE OF KUTCH" title="More than a desert. A world of experiences." text="Explore the landscapes and festival atmosphere that make a Rann Utsav getaway memorable."/>
        <div className="ru-gallery-grid">
          <figure className="ru-gallery-card ru-gallery-card-wide"><img src="/KALA-DUNGR.png" alt="Panoramic view of Kutch from Kala Dungar" loading="lazy"/><figcaption><b>Beyond the White Rann</b><span>Discover Kutch from its panoramic highlands</span></figcaption></figure>
          <figure className="ru-gallery-card"><img src="/RANN.jfif" alt="Rann Utsav festival setting in Kutch" loading="lazy"/><figcaption><b>The festival after sunset</b><span>Culture, colour and memorable evenings</span></figcaption></figure>
        </div>
      </div>
    </section>

    <section className="section ru-tariffs" id="rann-utsav-tariffs">
      <div className="container">
        <SectionTitle eyebrow="2026–27 SEASON" title="Clear pricing for your desert stay" text="Explore the supplied accommodation tariffs and seasonal supplements. Rates are in INR per person, excluding applicable taxes; final availability and date-wise pricing must be reconfirmed."/>
        <div className="ru-season"><CalendarDays size={18}/> 23 October 2026 – 4 March 2027 <span>Peak-date surcharges may apply</span></div>
        <div className="ru-table-wrap"><table className="ru-table"><thead><tr><th>Accommodation</th><th>1 night</th><th>2 nights</th><th>3 nights</th><th>Extra mattress / night</th></tr></thead><tbody>{tariffs.map((t)=><tr key={t.name}><th>{t.name}</th><td>{t.one}</td><td>{t.two}</td><td>{t.three}</td><td>{t.extra}</td></tr>)}</tbody></table></div>
        <div className="ru-tariff-notes"><p><Check size={16}/> Rates are exclusive of applicable taxes.</p><p><Check size={16}/> Children below 6 years are complimentary.</p><p><Check size={16}/> Single occupancy is charged at 75% of the double-occupancy cost.</p><p><Check size={16}/> Suite rates are shown for the stated occupancy: Darbari Suite (4 guests) and Rajwadi Suite (2 guests).</p></div>
        <div className="ru-surcharge"><h3>Additional seasonal tariff</h3><p>Extra per-person charges listed on the supplied tariff sheet, in addition to the base accommodation tariff:</p><div className="ru-table-wrap"><table className="ru-table"><thead><tr><th>Season / date category</th><th>1 night</th><th>2 nights</th><th>3 nights</th><th>Extra mattress / night</th></tr></thead><tbody><tr><th>Oct, Nov, Feb &amp; Mar full moon / Diwali; Dec &amp; Jan excluding full moon and Christmas</th><td>₹2,000</td><td>₹3,500</td><td>₹4,500</td><td>₹5,750 (tents / Deluxe AC); ₹4,750 (Non-AC)</td></tr><tr><th>Dec &amp; Jan peak dates / full moon</th><td>₹4,000</td><td>₹5,500</td><td>₹7,500</td><td>Confirm by date</td></tr></tbody></table></div><p className="ru-fineprint">The supplied second surcharge line refers to 19 Dec 2025–1 Jan 2026, which is outside the 2026–27 season shown above. Please confirm the updated 2026–27 date bands and mattress surcharge before payment.</p><a href={enquire('Rann Utsav 2026–27 tariff and surcharge confirmation')} {...newTab}>Ask for date-wise final tariff ↗</a></div>
        <p className="ru-fineprint">All prices and availability should be reconfirmed with the booking provider for the selected dates and occupancy before confirmation.</p>
      </div>
    </section>

    <section className="section ru-accommodations" id="rann-utsav-stays">
      <div className="container">
        <SectionTitle eyebrow="STAY YOUR WAY" title="Find your place in the White Desert" text="Choose the accommodation style that suits your trip. The final room category and occupancy are confirmed against availability for your dates."/>
        <div className="ru-stay-cards">
          {[
            {name:'Super Premium Tent',tag:'Elevated comfort',desc:'A more indulgent tent-city stay for guests who want extra comfort during their desert escape.',price:'From ₹9,900',icon:'✦'},
            {name:'Premium Tent',tag:'A refined favourite',desc:'A comfortable base for enjoying the White Rann, cultural evenings and Tent City experiences.',price:'From ₹8,900',icon:'✧'},
            {name:'Deluxe AC Swiss Cottage',tag:'Comfort essentials',desc:'A practical air-conditioned cottage option for a relaxed stay close to the festival atmosphere.',price:'From ₹7,900',icon:'◇'},
            {name:'Non-AC Swiss Cottage',tag:'Simple desert stay',desc:'A simpler accommodation choice for travellers who want to focus on the destination and experiences.',price:'From ₹5,900',icon:'⌂'}
          ].map((item)=><article className="ru-stay-card" key={item.name}><div className="ru-stay-card-mark"><BedDouble size={21}/><span>{item.icon}</span></div><small>{item.tag}</small><h3>{item.name}</h3><p>{item.desc}</p><div className="ru-stay-card-foot"><b>{item.price}</b><a href={enquire('Rann Utsav – '+item.name)} {...newTab}>Enquire <ArrowRight size={14}/></a></div></article>)}
        </div>
        <p className="ru-stay-disclaimer">Starting prices are indicative per person for the 1-night package, based on the supplied tariff. Taxes, occupancy rules and date-wise surcharges apply. Please confirm the final quote before booking.</p>
      </div>
    </section>

    <section className="ru-enquiry-band">
      <div className="container ru-enquiry-inner">
        <div><span className="ru-eyebrow">MAKE IT YOUR DESERT ESCAPE</span><h2>Let’s plan your Rann Utsav journey.</h2><p>Share your travel dates, group size and preferred stay. Our team can help you check accommodation, transfers and the applicable seasonal tariff.</p></div>
        <a className="ru-enquiry-link" href={enquire('Rann Utsav 2026–27 – availability and package enquiry')} {...newTab}>Enquire about your stay <ArrowRight size={17}/></a>
      </div>
    </section>

    <section className="section ru-itinerary">
      <div className="container">
        <div className="ru-stay-picker" id="ru-duration-picker">
          <span className="ru-eyebrow">BUILD YOUR TENT CITY STAY</span>
          <h2>Choose your stay duration</h2>
          <p>Switch between the available package lengths to view the suggested day-by-day plan.</p>
          <div className="ru-stay-options" role="group" aria-label="Choose Rann Utsav stay duration">
            {([{value:'1',label:'1 Night / 2 Days'},{value:'2',label:'2 Nights / 3 Days'},{value:'3',label:'3 Nights / 4 Days'}] as const).map(option=><button type="button" key={option.value} className={stay===option.value?'active':''} aria-pressed={stay===option.value} onClick={()=>setStay(option.value)}>{option.label}</button>)}
          </div>
          <div className="ru-selected-rate" aria-live="polite">
            <div className="ru-selected-rate-heading"><span><Sparkles size={15}/> YOUR SELECTED PACKAGE</span><b>{stay} {stay === '1' ? 'NIGHT' : 'NIGHTS'} · {departureDay} DAYS</b></div>
            <div className="ru-selected-rate-grid">
              {tariffs.map((item)=><div className="ru-selected-rate-item" key={item.name}><span>{item.name}</span><strong>{stay === '1' ? item.one : stay === '2' ? item.two : item.three}</strong></div>)}
            </div>
            <p>Listed tariff for your selected duration, based on the supplied rate sheet. Seasonal supplements, occupancy conditions and applicable taxes may change the final quote.</p>
          </div>
        </div>
        <div className="ru-transfer"><div><span className="ru-eyebrow">DAY 1 · ARRIVAL</span><h3>Bhuj to the Tent City, Dhordo</h3><p>Check-in begins from 12:30 PM. The Tent City is approximately 85 km from Bhuj, around 1 hour 45 minutes by road.</p></div><div className="ru-departures"><h4>Fixed transfer departures from Bhuj Airport / Railway Station</h4>{[['08:15 AM','Bhuj Airport and Railway Station'],['10:00 AM','Bhuj Airport and Railway Station'],['01:30 PM','Bhuj Airport and Railway Station'],['03:30 PM','Bhuj Airport and Railway Station']].map(([time,place])=><p key={time}><b>{time}</b><span>{place}</span></p>)}</div></div>
        <div className="ru-itinerary-summary">
          <span><CalendarDays size={16}/> {stay} {stay === '1' ? 'night' : 'nights'} / {departureDay} days</span>
          <span><Check size={16}/> {extraDays === 0 ? 'Arrival, desert evening and departure' : extraDays === 1 ? 'Arrival, one full experience day and departure' : 'Arrival, two full experience days and departure'}</span>
        </div>
        <div className="ru-day-block">
          <div className="ru-day-heading"><span>DAY 01</span><div><h3>Arrival at the White Desert</h3><p>Settle in, explore the Tent City and enjoy your first evening in Kutch.</p></div></div>
          <div className="ru-timeline">
            {[
              ['12:30 PM – 01:00 PM','Warm welcome, refreshments and check-in'],
              ['01:00 PM – 02:30 PM','Lunch at the respective dining area'],
              ['02:30 PM – 04:00 PM','Leisure time and activities: Skyzilla, Club House, craft market, selfie points, rejuvenation centre, art gallery and live Kutch craft demonstrations'],
              ['04:00 PM – 05:00 PM','High tea'],
              ['05:00 PM – 07:00 PM','Visit Sunset Point and the White Rann. Transfers are arranged by bus, camel cart or a combination of both.'],
              ['07:00 PM – 07:30 PM','Return to the Tent City'],
              ['07:30 PM – 09:00 PM','Dinner at the respective dining area'],
              ['09:00 PM – 10:30 PM','Kutchi cultural performances and entertainment'],
            ].map(([time,desc],i)=><article className="ru-time-item" key={time}><span className="ru-time-dot">{String(i+1).padStart(2,'0')}</span><div><b>{time}</b><p>{desc}</p></div></article>)}
          </div>
        </div>
        {Array.from({length:extraDays},(_,index)=>(
          <div className="ru-extra-day" key={index}>
            <div className="ru-extra-day-head"><span className="ru-eyebrow">DAY {index+2} · FULL DAY AT TENT CITY</span><h3>{index===0?'Discover more of the desert and its culture':'Take another day at your own pace'}</h3><p>{index===0?'Enjoy a full day to explore Tent City experiences, local crafts and the changing colours of the White Rann.':'Use your additional day for a slower desert escape, revisit favourite experiences or explore more of the region at your own pace.'} Activity access and sunset transfers are subject to the operating schedule on your selected date.</p></div>
            <div className="ru-departures">
              <h4>Day {index+2} suggested schedule</h4>
              <p><b>07:30 – 09:30</b><span>Breakfast at the dining area</span></p>
              <p><b>09:30 – 12:30</b><span>{index===0?'Explore Tent City facilities, craft market and available cultural activities':'Leisure time, optional experiences and local craft discoveries'}</span></p>
              <p><b>12:30 – 02:30</b><span>Lunch</span></p>
              <p><b>02:30 – 04:00</b><span>Relax, enjoy the facilities or choose an available activity</span></p>
              <p><b>04:00 – 05:00</b><span>High tea</span></p>
              <p><b>05:00 – 07:30</b><span>Sunset / White Rann visit and return, subject to the day's transfer schedule</span></p>
              <p><b>07:30 PM onwards</b><span>Dinner followed by Kutchi cultural performances</span></p>
            </div>
          </div>
        ))}
        <div className="ru-transfer ru-day-two"><div><span className="ru-eyebrow">DAY {String(departureDay).padStart(2,'0')} · DEPARTURE</span><h3>A peaceful morning and return</h3><p>Enjoy breakfast, complete checkout and begin your return journey from the Tent City.</p></div><div className="ru-departures"><h4>Departure morning schedule</h4><p><b>06:00 – 06:30</b><span>Morning tea</span></p><p><b>06:30 – 07:30</b><span>Yoga session</span></p><p><b>07:30 – 09:30</b><span>Breakfast</span></p><p><b>09:30 onwards</b><span>Checkout and departure transfers</span></p>{stay === '2' && <p><b>11:30 AM – 02:00 PM</b><span>Complimentary Smritivan Earthquake Museum sightseeing in Bhuj, subject to schedule and museum opening days (closed Mondays). Confirm this inclusion for your travel date.</span></p>}</div></div>
        <div className="ru-important"><Clock3 size={19}/><div><b>Transfer and check-in notes</b><p>Fixed transfer timings are subject to change. Complimentary transfers are not available after the listed departures; individual transfers can be requested at an additional charge. Early tent allotment is subject to availability.</p></div></div>
      </div>
    </section>

    <section className="section ru-faq">
      <div className="container"><SectionTitle eyebrow="PLAN WITH CONFIDENCE" title="Frequently asked questions" text="A few useful details to help you prepare for your stay at the White Desert."/><div className="ru-faq-grid">{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>
    </section>
  </div>;
}
