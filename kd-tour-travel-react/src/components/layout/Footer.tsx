import { MapPin, Phone, MessageCircle } from 'lucide-react';
import Brand from '../Brand';
import { services, navLinks, enquire } from '../../data/site';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="kd-footer">
      <div className="container kd-footer-main">
        <div className="kd-footer-brand">
          <Brand />
          <p>
            We offer comfortable, safe and reliable travel services to make your
            trip in Bhuj, Kutch or Gujarat memorable.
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
            <MessageCircle size={17} /> WhatsApp Enquiry
          </a>
        </div>

        <nav className="kd-footer-column" aria-label="Footer quick links">
          <h3>Quick links</h3>
          {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>

        <div className="kd-footer-column kd-footer-services">
          <h3>Our services</h3>
          {services.map(({ title }) => (
            <a key={title} href={enquire(title)} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ))}
        </div>

        <div className="kd-footer-column kd-footer-contact">
          <h3>Get in touch</h3>
          <span className="kd-footer-contact-label">Call or WhatsApp</span>
          <a href="tel:+917621813464"><Phone size={15} /> +91 76218 13464</a>
          <span className="kd-footer-contact-label">Alternate number</span>
          <a href="tel:+919924509219"><Phone size={15} /> +91 99245 09219</a>
          <span className="kd-footer-contact-label">Location</span>
          <p>Meghpar – Kutch, Gujarat, India</p>
        </div>
      </div>

      <div className="container kd-footer-bottom">
        <span>© {new Date().getFullYear()} KD Tours & Travels. All rights reserved.</span>
        <span>Meghpar, Kutch, Gujarat</span>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
