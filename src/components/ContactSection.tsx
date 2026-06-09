import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { BUSINESS, WHATSAPP_MESSAGE } from '@/data/businessInfo';
import './ContactSection.css';

export default function ContactSection() {
  return (
    <div className="contact__bg" id="contact">
      <div className="contact__inner">
        <motion.div style={{ textAlign: 'center' }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-label section-label--light" style={{ textAlign: 'center', display: 'block' }}>Get In Touch</span>
          <h2 className="section-title section-title--light">Contact <span className="gold-text">Us</span></h2>
          <div className="divider" style={{ justifyContent: 'center' }} />
        </motion.div>
        <div className="contact__grid">
          <motion.a href={`tel:${BUSINESS.phone}`} className="contact__card"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <Phone size={30} color="var(--gold-light)" />
            <h3>Call Us</h3>
            <p>{BUSINESS.phoneFormatted}</p>
          </motion.a>
          <motion.a href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
            target="_blank" rel="noopener noreferrer" className="contact__card"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
            <MessageCircle size={30} color="#4ade80" />
            <h3>WhatsApp</h3>
            <p>Chat with us instantly</p>
          </motion.a>
          <motion.div className="contact__card"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
            <MapPin size={30} color="var(--gold-light)" />
            <h3>Visit Us</h3>
            <p>{BUSINESS.address}</p>
          </motion.div>
          <motion.div className="contact__card"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
            <Clock size={30} color="var(--gold-light)" />
            <h3>Store Hours</h3>
            <p>Tue – Sun: 9:30 AM – 10:00 PM<br /><span style={{ color: '#f87171' }}>Monday Closed</span></p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
