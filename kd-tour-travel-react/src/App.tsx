import { useState, type FormEvent } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  ArrowUpRight,
  Menu,
  X,
  Phone,
  MapPin,
  CarFront,
  Route,
  BusFront,
  Users,
  Compass,
  CalendarDays,
  ShieldCheck,
  Clock3,
  MessageCircle,
  ChevronRight,
} from 'lucide-react';
import Brand from './components/Brand';
import Scene3D from './components/Scene3D';

const phone1 = '917621813464';
const wa = (message: string) =>
  `https://wa.me/${phone1}?text=${encodeURIComponent(message)}`;

const services = [
  {
    icon: CarFront,
    n: '01',
    title: 'Car Rental',
    text: 'Comfortable rides for local sightseeing, transfers and outstation travel.',
  },
  {
    icon: Route,
    n: '02',
    title: 'Self Drive Car',
    text: 'Take the wheel and explore Kutch and Gujarat at your own pace.',
  },
  {
    icon: BusFront,
    n: '03',
    title: 'Tempo Traveller',
    text: 'Spacious group travel for family holidays, friends and excursions.',
  },
  {
    icon: CarFront,
    n: '04',
    title: 'Force Urbania',
    text: 'A premium group travel option for comfortable road journeys.',
  },
  {
    icon: BusFront,
    n: '05',
    title: 'Mini Bus',
    text: 'Convenient transportation for larger groups, events and tours.',
  },
  {
    icon: ArrowUpRight,
    n: '06',
    title: 'One Way Taxi',
    text: 'Point-to-point rides for the route and destination you choose.',
  },
  {
    icon: Compass,
    n: '07',
    title: 'Kutch Tour Package',
    text: 'Discover the landscapes, heritage and living culture of Kutch.',
  },
  {
    icon: CalendarDays,
    n: '08',
    title: 'Rann Utsav Booking',
    text: 'Travel and booking assistance for your White Rann experience.',
  },
  {
    icon: Users,
    n: '09',
    title: 'Group Booking',
    text: 'Coordinate travel for families, friends and organized groups.',
  },
];

const destinations = [
  {
    title: 'The Great White Rann',
    tag: 'THE ICON OF KUTCH',
    img: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85',
    cls: 'destination-large',
  },
  {
    title: 'Bhuj & Heritage',
    tag: 'CULTURE • CRAFT • HISTORY',
    img: 'https://images.unsplash.com/photo-1518005020951-eccf9a5bf1f0?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Gujarat Road Trips',
    tag: 'FIND YOUR OWN ROUTE',
    img: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85',
  },
];

const fleet = [
  {
    title: 'Premium Cars',
    sub: 'City rides & outstation',
    img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Self Drive',
    sub: 'Freedom on the open road',
    img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Tempo Traveller',
    sub: 'Travel together comfortably',
    img: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Urbania & Mini Bus',
    sub: 'Group travel made easier',
    img: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85',
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState('Car Rental');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [details, setDetails] = useState('');

  const sendEnquiry = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = [
      'Hello KD Tours & Travels, I would like to enquire about a trip.',
      `Name: ${name}`,
      `Mobile: ${mobile || 'Not provided'}`,
      `Service: ${service}`,
      `Details: ${details || 'Please contact me.'}`,
    ].join('\n');

    window.open(wa(message), '_blank', 'noopener,noreferrer');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="top-strip">
        <div className="container strip-inner">
          <span>
            <MapPin size={13} /> MEGHPAR – KUTCH, GUJARAT
          </span>
          <span className="strip-right">
            TOURS <b>•</b> TRAVELS <b>•</b> TRANSPORTATION
          </span>
        </div>
      </div>

      <header className="header">
        <div className="container nav-wrap">
          <Brand />
          <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
            {['Services', 'Destinations', 'Fleet', 'Rann Utsav', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            ))}
            <a className="nav-book" href="#contact" onClick={closeMenu}>
              BOOK YOUR RIDE <ArrowUpRight size={15} />
            </a>
          </nav>
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg" />
          <div className="hero-grid container">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            >
              <motion.div className="eyebrow" variants={fadeUp}>
                <span /> WELCOME TO KD TOURS & TRAVELS
              </motion.div>
              <motion.h1 variants={fadeUp}>
                THE ROAD IS<br />
                YOURS TO <em>EXPLORE.</em>
              </motion.h1>
              <motion.p variants={fadeUp}>
                From the white desert of Kutch to the heart of Gujarat — travel comfortably,
                discover freely and make every kilometre count.
              </motion.p>
              <motion.div className="hero-actions" variants={fadeUp}>
                <a
                  className="btn btn-orange"
                  href={wa('Hello KD Tours & Travels, I would like to plan a trip.')}
                >
                  PLAN YOUR JOURNEY <ArrowUpRight size={17} />
                </a>
                <a className="btn btn-outline" href="#services">
                  EXPLORE SERVICES <ChevronRight size={16} />
                </a>
              </motion.div>
              <motion.div className="hero-proof" variants={fadeUp}>
                <span className="proof-icon">
                  <ShieldCheck size={17} />
                </span>
                <span>
                  <b>PERSONAL TRAVEL ASSISTANCE</b>
                  <small>Bhuj • Kutch • Across Gujarat</small>
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.25 }}
            >
              <Scene3D />
              <div className="visual-chip chip-top">
                <span /> COMFORT IN EVERY MILE
              </div>
              <div className="visual-chip chip-bottom">
                KD <b>ROAD EXPERIENCE</b>
              </div>
            </motion.div>
          </div>
          <div className="hero-bottom container">
            <span>01 / 04 &nbsp; DISCOVER YOUR NEXT DESTINATION</span>
            <span className="scroll-line" />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </section>

        <section className="trust-band">
          <div className="container trust-grid">
            <div>
              <CarFront />
              <span>
                <b>Multiple vehicle options</b>
                <small>Choose your kind of ride</small>
              </span>
            </div>
            <div>
              <MapPin />
              <span>
                <b>Local Kutch knowledge</b>
                <small>Rooted in Meghpar – Kutch</small>
              </span>
            </div>
            <div>
              <Users />
              <span>
                <b>Solo to group journeys</b>
                <small>Travel together, your way</small>
              </span>
            </div>
            <div>
              <MessageCircle />
              <span>
                <b>Direct enquiry</b>
                <small>Speak with Chandrakant</small>
              </span>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow dark-eyebrow">WHAT WE OFFER</div>
                <h2>
                  ONE TEAM. <em>NINE WAYS</em>
                  <br />
                  TO MAKE IT HAPPEN.
                </h2>
              </div>
              <p>
                Whether you need a quick city ride, a long-distance journey or a complete group
                getaway, we help you find the right way to travel.
              </p>
            </div>
            <div className="service-grid">
              {services.map(({ icon: Icon, n, title, text }, i) => (
                <motion.a
                  href={wa(`Hello KD Tours & Travels, I am interested in ${title}. Please share details.`)}
                  className="service-card"
                  key={n}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ delay: (i % 3) * 0.06 }}
                >
                  <div className="service-card-top">
                    <span className="service-number">{n} / SERVICE</span>
                    <span className="service-icon">
                      <Icon size={22} />
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="card-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section className="destination-section" id="destinations">
          <div className="container">
            <div className="section-head light-head">
              <div>
                <div className="eyebrow">THE LAND WE LOVE</div>
                <h2>
                  EXPERIENCE THE
                  <br />
                  <em>SPIRIT OF KUTCH.</em>
                </h2>
              </div>
              <p>
                Ancient stories, vast landscapes and vibrant traditions. Let the journey introduce
                you to the magic of Gujarat.
              </p>
            </div>
            <div className="destination-grid">
              {destinations.map((destination) => (
                <a
                  href={wa(`Hello, I would like to enquire about travelling to ${destination.title}.`)}
                  className={`destination-card ${destination.cls || ''}`}
                  key={destination.title}
                >
                  <img src={destination.img} alt={destination.title} />
                  <div className="destination-shade" />
                  <div className="destination-info">
                    <small>{destination.tag}</small>
                    <h3>{destination.title}</h3>
                    <span>
                      EXPLORE <ArrowUpRight size={16} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="fleet-section" id="fleet">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow dark-eyebrow">YOUR RIDE, YOUR ROUTE</div>
                <h2>
                  THE RIGHT RIDE FOR
                  <br />
                  <em>EVERY ROAD.</em>
                </h2>
              </div>
              <p>
                From private travel to spacious group transportation, tell us about your journey and
                we'll help you enquire about a suitable option.
              </p>
            </div>
            <div className="fleet-grid">
              {fleet.map((vehicle, i) => (
                <motion.article
                  className="fleet-card"
                  key={vehicle.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="fleet-photo">
                    <img src={vehicle.img} alt={vehicle.title} />
                    <span>0{i + 1}</span>
                  </div>
                  <div className="fleet-detail">
                    <div>
                      <h3>{vehicle.title}</h3>
                      <p>{vehicle.sub}</p>
                    </div>
                    <a
                      href={wa(`Hello KD Tours & Travels, please share details for ${vehicle.title}.`)}
                      aria-label={`Enquire about ${vehicle.title}`}
                    >
                      <ArrowUpRight />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
            <p className="fleet-note">
              Vehicle images shown are illustrative. Actual vehicle availability and specifications
              are confirmed during enquiry.
            </p>
          </div>
        </section>

        <section className="rann-section" id="rann-utsav">
          <div className="rann-photo">
            <img
              src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1500&q=90"
              alt="Golden desert sunset"
            />
          </div>
          <div className="rann-content">
            <div className="eyebrow">A SPECIAL KUTCH EXPERIENCE</div>
            <h2>
              THE WHITE RANN.
              <br />
              <em>A THOUSAND MEMORIES.</em>
            </h2>
            <p>
              Planning a visit to Rann Utsav? Let KD Tours & Travels assist with your travel
              arrangements and group transportation. Enjoy the culture, colours and wide-open
              beauty of Kutch.
            </p>
            <div className="rann-tags">
              <span>RANN UTSAV</span>
              <span>GROUP TRAVEL</span>
              <span>KUTCH TOUR</span>
            </div>
            <a
              href={wa('Hello KD Tours & Travels, I am interested in Rann Utsav travel and booking assistance.')}
              className="btn btn-orange"
            >
              ENQUIRE FOR RANN UTSAV <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="why-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow dark-eyebrow">THE KD PROMISE</div>
                <h2>
                  GOOD JOURNEYS.
                  <br />
                  <em>GOOD PEOPLE.</em>
                </h2>
              </div>
              <p>
                We believe a memorable trip begins with dependable communication, thoughtful
                planning and a comfortable way to get there.
              </p>
            </div>
            <div className="promise-grid">
              <div>
                <ShieldCheck />
                <h3>Trust & care</h3>
                <p>Personal assistance to help plan your travel requirements.</p>
              </div>
              <div>
                <Compass />
                <h3>Local understanding</h3>
                <p>Focused on Bhuj, Kutch and destinations across Gujarat.</p>
              </div>
              <div>
                <Clock3 />
                <h3>Plan with clarity</h3>
                <p>Discuss your route, dates and vehicle requirements directly.</p>
              </div>
              <div>
                <Users />
                <h3>Travel for everyone</h3>
                <p>Options for individual travellers, families and groups.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-intro">
              <div className="eyebrow">LET'S GET YOU MOVING</div>
              <h2>
                YOUR NEXT
                <br />
                JOURNEY STARTS
                <br />
                <em>RIGHT HERE.</em>
              </h2>
              <p>Share your travel plan. Chandrakant will be happy to help you with your enquiry.</p>
              <div className="contact-phone">
                <span>
                  <Phone size={17} />
                </span>
                <div>
                  <small>CALL / WHATSAPP</small>
                  <a href="tel:+917621813464">+91 76218 13464</a>
                </div>
              </div>
              <div className="contact-phone">
                <span>
                  <Phone size={17} />
                </span>
                <div>
                  <small>ALTERNATE NUMBER</small>
                  <a href="tel:+919924509219">+91 99245 09219</a>
                </div>
              </div>
              <div className="location-note">
                <MapPin size={17} /> MEGHPAR – KUTCH, GUJARAT
              </div>
            </div>

            <form className="enquiry-form" onSubmit={sendEnquiry}>
              <div className="form-title">
                <span>TRIP ENQUIRY</span>
                <small>WE'LL CONNECT ON WHATSAPP</small>
              </div>
              <label>
                Your name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="How should we address you?"
                  required
                />
              </label>
              <label>
                Mobile number
                <input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Your contact number"
                  inputMode="tel"
                />
              </label>
              <label>
                Service required
                <select value={service} onChange={(e) => setService(e.target.value)}>
                  {services.map((item) => (
                    <option key={item.title} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Trip details
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Travel date, destination, number of travellers..."
                />
              </label>
              <button className="btn btn-orange form-submit" type="submit">
                SEND ENQUIRY ON WHATSAPP <ArrowUpRight size={17} />
              </button>
              <small className="form-privacy">
                Your enquiry opens directly in WhatsApp. No online payment is collected here.
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-top">
          <Brand />
          <div className="footer-tagline">
            TRAVEL WELL.
            <br />
            <em>LIVE THE JOURNEY.</em>
          </div>
          <a className="back-top" href="#home">
            BACK TO TOP ↑
          </a>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} KD TOURS & TRAVELS · MEGHPAR – KUTCH</span>
          <span>TOURS • TRAVELS • TRANSPORTATION</span>
        </div>
      </footer>

      <a
        className="floating-wa"
        href={wa('Hello KD Tours & Travels, I have a travel enquiry.')}
        aria-label="WhatsApp KD Tours and Travels"
      >
        <MessageCircle size={23} />
        <span>CHAT WITH US</span>
      </a>
    </div>
  );
}
