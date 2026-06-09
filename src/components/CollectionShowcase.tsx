import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BUSINESS, WHATSAPP_MESSAGE } from '@/data/businessInfo';
import './CollectionShowcase.css';

const COLLECTIONS = [
  {
    title: 'Bridal Gold',
    desc: 'Exquisite necklace sets, chokers, bangles & complete bridal packages crafted for your special day.',
    image: '/bridal-gold.png',
    category: 'Wedding Collection',
  },
  {
    title: 'Daily Wear',
    desc: 'Elegant chains, studs, rings & mangalsutras — timeless designs for everyday grace.',
    image: '/daily-wear.png',
    category: 'Everyday Elegance',
  },
  {
    title: 'Silver & Puja',
    desc: 'Pure silver puja thalis, Ganpati idols, coins & traditional items for auspicious occasions.',
    image: '/silver-puja.png',
    category: 'Spiritual Collection',
  },
];

export default function CollectionShowcase() {
  return (
    <div className="collections__bg" id="collections">
      <div className="collections__inner">
        <motion.div className="collections__header" initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-label section-label--light">Our Categories</span>
          <h2 className="section-title section-title--light">Our Collections</h2>
          <div className="divider" />
        </motion.div>

        <div className="collections__grid">
          {COLLECTIONS.map((col, i) => (
            <motion.div key={col.title} className="col-card"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.14 }}>
              <div className="col-card__image-wrap">
                <img src={col.image} alt={col.title} className="col-card__image" loading="lazy" />
                <div className="col-card__overlay">
                  <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
                    target="_blank" rel="noopener noreferrer" className="col-card__cta">
                    Enquire Now
                  </a>
                </div>
              </div>
              <div className="col-card__body">
                <span className="col-card__category">{col.category}</span>
                <h3 className="col-card__title">{col.title}</h3>
                <p className="col-card__desc">{col.desc}</p>
                <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
                  target="_blank" rel="noopener noreferrer" className="col-card__link">
                  View Collection <ArrowRight size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
