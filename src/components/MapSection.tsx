import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { BUSINESS } from '@/data/businessInfo';
import './MapSection.css';

export default function MapSection() {
  return (
    <section className="map-section" id="location">
      <motion.div className="map-section__header section" initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <p className="section-label">Find Us</p>
        <h2 className="section-title">Visit Our <span className="gold-text">Store</span></h2>
        <div className="divider" />
      </motion.div>
      <div className="map-section__wrap">
        <iframe className="map-section__iframe" title="New Prakash Jewellers Location"
          src={BUSINESS.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen />
        <div className="map-section__overlay">
          <div className="map-section__info">
            <h3>New Prakash Jewellers</h3>
            <p>{BUSINESS.address}</p>
            <a href={BUSINESS.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <Navigation size={16} /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
