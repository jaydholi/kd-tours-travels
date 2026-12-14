import { MessageCircle } from 'lucide-react';
import { wa, newTab } from '../../data/site';

export default function WhatsAppButton() {
  return (
    <a className="floating-wa" href={wa('Hello KD Tours & Travels, I have a travel enquiry.')} aria-label="Chat with KD Tours & Travels on WhatsApp" {...newTab}>
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
