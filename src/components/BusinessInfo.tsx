import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Star, Shield, Diamond } from 'lucide-react';
import { BUSINESS } from '@/data/businessInfo';
import './BusinessInfo.css';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function BusinessInfo() {
  return (
    <section className="biz" id="about">
      <div className="biz__bg">
        <div className="biz__container">
          <div className="biz__grid">
            <motion.div className="biz__image-block" initial="hidden" whileInView="visible"
              viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.7 }}>
              <div className="biz__image-stack">
                <img src="/bridal-gold.png" alt="Bridal collection" className="biz__img-main" />
                <img src="/daily-wear.png" alt="Daily wear" className="biz__img-overlap" />
              </div>
            </motion.div>

            <motion.div className="biz__text" initial="hidden" whileInView="visible"
              viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.7, delay: 0.2 }}>
              <p className="section-label">Since 1985</p>
              <h2 className="section-title">Jewellery Store</h2>
              <div className="divider" />
              <p className="biz__desc">
                For over three decades, New Prakash Jewellers has been the trusted name in Kurla West
                for pure gold and silver jewellery. Every piece is handcrafted with precision, carrying
                forward a legacy of trust and exceptional craftsmanship.
              </p>
              <ul className="biz__features">
                <li><Diamond size={14} color="#c3935b" /> BIS Hallmark Certified Jewellery</li>
                <li><Diamond size={14} color="#c3935b" /> 40+ Years of Heritage Trust</li>
                <li><Diamond size={14} color="#c3935b" /> Custom Bridal Collections</li>
                <li><Diamond size={14} color="#c3935b" /> Competitive Making Charges</li>
              </ul>
              <div className="biz__rating">
                <div className="biz__stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(BUSINESS.rating) ? '#c3935b' : 'none'}
                      color="#c3935b" strokeWidth={1.5} />
                  ))}
                </div>
                <span className="biz__rating-text">
                  {BUSINESS.rating} / 5 · {BUSINESS.ratingCount}+ reviews
                </span>
              </div>
              <div className="biz__actions">
                <a href="#collections" className="btn-dark">Go to Shop</a>
                <a href="#contact" className="btn-outline">View More</a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
