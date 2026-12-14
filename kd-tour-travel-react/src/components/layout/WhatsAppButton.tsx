import { MessageCircle, Phone } from 'lucide-react';
import { wa, newTab, TEL_MAIN } from '../../data/site';

export default function WhatsAppButton() {
  return (
    <div className="floating">
      <a href={TEL_MAIN} aria-label="Call KD Tours & Travels"><Phone size={22} aria-hidden="true" /></a>
      <a className="floating-wa" href={wa('Hello KD Tours & Travels, I have a travel enquiry.')} aria-label="Chat with KD Tours & Travels on WhatsApp" {...newTab}>
        <MessageCircle size={26} aria-hidden="true" />
      </a>
    </div>
  );
}
