import { ArrowUpRight, MapPin, Phone, MessageCircle } from 'lucide-react';
import Brand from '../Brand';
import './Footer.css';

const services = [
  'Car Rental',
  'Self Drive Car',
  'Tempo Traveller',
  'Force Urbania',
  'Mini Bus',
  'One Way Taxi',
  'Kutch Tour Package',
  'Rann Utsav Booking',
  'Group Booking',
];

const enquiryLink = (service: string) =>
  `https://wa.me/917621813464?text=${encodeURIComponent(
    `Hello KD Tours & Travels, I would like to enquire about ${service}. Please share details.`
  )}`;

export default function Footer() {
  return (
    <footer className="kd-footer">
      <div className="kd-footer-glow" aria-hidden="true" />
      <div className="container kd-footer-main">
        <div className="kd-footer-brand">
          <Brand />
          <p>
            Comfortable journeys, thoughtful travel assistance and memorable
            experiences across Kutch and Gujarat.
          </p>
          <div className="kd-footer-location">
            <MapPin size={17} />
            <span>Meghpar – Kutch, Gujarat, India</span>
          </div>
          <a
            className="kd-footer-whatsapp"
            href="https://wa.me/917621813464?text=Hello%20KD%20Tours%20%26%20Travels"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} /> CHAT WITH OUR TEAM <ArrowUpRight size={16} />
          </a>
        </div>

        <nav className="kd-footer-column" aria-label="Footer quick links">
          <h3>QUICK LINKS</h3>
          <a href="#home">Home</a>
          <a href="#services">Our Services</a>
          <a href="#destinations">Destinations</a>
          <a href="#fleet">Our Fleet</a>
          <a href="#rann-utsav">Rann Utsav</a>
          <a href="#contact">Contact Us</a>
        </nav>

        <div className="kd-footer-column kd-footer-services">
          <h3>OUR SERVICES</h3>
          {services.map((service) => (
            <a key={service} href={enquiryLink(service)} target="_blank" rel="noopener noreferrer">
              {service}
            </a>
          ))}
        </div>

        <div className="kd-footer-column kd-footer-contact">
          <h3>GET IN TOUCH</h3>
          <span className="kd-footer-contact-label">CALL / WHATSAPP</span>
          <a href="tel:+917621813464"><Phone size={15} /> +91 76218 13464</a>
          <span className="kd-footer-contact-label">ALTERNATE NUMBER</span>
          <a href="tel:+919924509219"><Phone size={15} /> +91 99245 09219</a>
          <span className="kd-footer-contact-label">LOCATION</span>
          <p>Meghpar – Kutch, Gujarat, India</p>
        </div>
      </div>

      <div className="container kd-footer-bottom">
        <span>© {new Date().getFullYear()} KD Tours & Travels. All rights reserved.</span>
        <span>MEGHPAR · KUTCH · GUJARAT</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
