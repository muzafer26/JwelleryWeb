import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { BUSINESS, WHATSAPP_MESSAGE } from '@/data/businessInfo';
import './ContactSection.css';

export default function ContactSection() {
  return (
    <section className="contact section" id="contact">
      <motion.div style={{ textAlign: 'center' }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <p className="section-label" style={{ textAlign: 'center' }}>Get In Touch</p>
        <h2 className="section-title">Contact Us</h2>
        <div className="divider" style={{ justifyContent: 'center', margin: '16px auto 20px' }}>
          <span style={{ display: 'none' }} />
        </div>
      </motion.div>
      <div className="contact__grid">
        <motion.a href={`tel:${BUSINESS.phone}`} className="contact__card"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <Phone size={28} color="#c3935b" />
          <h3>Call Us</h3>
          <p>{BUSINESS.phoneFormatted}</p>
        </motion.a>
        <motion.a href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
          target="_blank" rel="noopener noreferrer" className="contact__card"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
          <MessageCircle size={28} color="#25D366" />
          <h3>WhatsApp</h3>
          <p>Chat with us instantly</p>
        </motion.a>
        <motion.div className="contact__card"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
          <MapPin size={28} color="#c3935b" />
          <h3>Visit Us</h3>
          <p>{BUSINESS.address}</p>
        </motion.div>
        <motion.div className="contact__card"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
          <Clock size={28} color="#c3935b" />
          <h3>Store Hours</h3>
          <p>Tue – Sun: 9:30 AM – 10:00 PM<br /><span style={{ color: '#D4453A' }}>Monday Closed</span></p>
        </motion.div>
      </div>
    </section>
  );
}
