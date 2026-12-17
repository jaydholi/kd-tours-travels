import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Compass, MapPin, Sparkles } from 'lucide-react';
import { services } from '../../data/site';
import { servicePath } from '../../data/pages';

const landmarks = [
  { title: 'Great Rann of Kutch', detail: 'Walk across the surreal White Desert and take in its endless salt horizon.', tag: 'The iconic white desert' },
  { title: 'Kala Dungar', detail: 'Take in sweeping views of the Rann from Kutch’s highest hill.', tag: 'Panoramic hill views' },
  { title: 'Bhuj & its palaces', detail: 'Discover the heritage and architecture of Aina Mahal and Prag Mahal.', tag: 'Culture & heritage' },
  { title: 'Mandvi & Vijay Vilas', detail: 'Slow down by the coast and explore the royal palace grounds.', tag: 'Coast & royal history' },
  { title: 'Kutch craft villages', detail: 'Meet the region’s living traditions through its villages and handmade crafts.', tag: 'Local art & craft' },
];

const serviceDescriptions: Record<string, string> = {
  'Car Rental': 'Comfortable private rides for local travel and outstation journeys.',
  'Self Drive Car': 'Enjoy the freedom to explore Kutch at your own pace.',
  'Tempo Traveller': 'Spacious group travel with room for everyone.',
  'Force Urbania': 'A premium, comfortable choice for larger groups.',
  'Mini Bus': 'Practical transport for events, tours and group outings.',
  'One Way Taxi': 'Convenient point-to-point travel without a return booking.',
  'Kutch Tour Package': 'Bring the region’s highlights together in one planned trip.',
  'Rann Utsav Booking': 'Plan your visit around the celebrated Rann Utsav experience.',
  'Chhapaiya Dham Yatra': 'Thoughtful travel arrangements for your pilgrimage.',
  'Nepal Yatra': 'Plan a smooth journey for your Nepal trip.',
  'Chardham Yatra': 'Travel support for your Chardham pilgrimage.',
  'Group Booking': 'Coordinate vehicles and travel plans for your group.',
};

/** Premium Kutch inspiration and travel services section. */
export default function KutchGuide() {
  return (
    <section className="section kutch-experience" aria-labelledby="kutch-guide-title">
      <div className="container">
        <div className="kutch-intro">
          <div className="kutch-intro-copy">
            <span className="kutch-eyebrow"><Compass size={15} aria-hidden="true" /> THE KD KUTCH EDIT</span>
            <h2 id="kutch-guide-title">A little bit of everything.<br /><span>All of it unforgettable.</span></h2>
            <p>Kutch brings together salt desert, hills, coastline, royal heritage and remarkable village crafts. Start in Bhuj, then let the landscape set the pace.</p>
          </div>
          <div className="kutch-intro-aside">
            <span className="kutch-aside-icon"><Sparkles size={20} aria-hidden="true" /></span>
            <strong>Your Kutch journey, thoughtfully planned.</strong>
            <span>Discover the places. We’ll help you connect the dots.</span>
          </div>
        </div>

        <div className="kutch-section-heading">
          <div><span className="kutch-overline">01 / EXPLORE THE REGION</span><h3>What to see in Kutch</h3></div>
          <Link className="kutch-text-link" to="/destinations">Explore all places <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="kutch-landmark-grid">
          {landmarks.map((place, index) => (
            <Link className="kutch-landmark" to="/destinations" key={place.title} aria-label={`Explore ${place.title} destinations`}>
              <span className="kutch-landmark-top"><span>0{index + 1}</span><ArrowUpRight size={18} aria-hidden="true" /></span>
              <span className="kutch-landmark-tag"><MapPin size={12} aria-hidden="true" /> {place.tag}</span>
              <strong>{place.title}</strong>
              <span className="kutch-landmark-detail">{place.detail}</span>
            </Link>
          ))}
        </div>

        <div className="kutch-services-panel">
          <div className="kutch-services-heading">
            <div><span className="kutch-overline">02 / TRAVEL WITH KD</span><h3>What we arrange</h3><p>One team for the vehicle, the route and the plan. Choose the service that fits your journey.</p></div>
            <Link className="kutch-contact-link" to="/contact">Let’s plan your trip <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="kutch-service-grid">
            {services.map((service, index) => (
              <Link className="kutch-service-item" to={servicePath(service.title)} key={service.title}>
                <span className="kutch-service-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="kutch-service-copy"><strong>{service.title}</strong><span>{serviceDescriptions[service.title] ?? 'Travel arrangements tailored to your journey.'}</span></span>
                <ArrowUpRight className="kutch-service-arrow" size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="kutch-bottom-line"><span><Check size={16} aria-hidden="true" /> Personal assistance from enquiry to journey</span><Link to="/contact">Contact our team <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </div>
    </section>
  );
}
