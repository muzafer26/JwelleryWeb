import { MessageCircle } from 'lucide-react';
import { BUSINESS, WHATSAPP_MESSAGE } from '@/data/businessInfo';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  return (
    <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
      target="_blank" rel="noopener noreferrer"
      className="whatsapp-btn" aria-label="Chat on WhatsApp" title="Chat with us on WhatsApp">
      <MessageCircle size={26} />
    </a>
  );
}
