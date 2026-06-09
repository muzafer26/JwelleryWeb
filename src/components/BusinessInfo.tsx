import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { BUSINESS } from '@/data/businessInfo';
import './BusinessInfo.css';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function BusinessInfo() {
  return (
    <section className="biz" id="about">
      <div className="biz__wrap">
        <div className="biz__container">
          <div className="biz__grid">
            <motion.div className="biz__image-block" initial="hidden" whileInView="visible"
              viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.8 }}>
              <div className="biz__image-stack">
                <div className="biz__img-bar" />
                <img src="/bridal-gold.png" alt="Bridal collection" className="biz__img-main" />
                <img src="/daily-wear.png" alt="Daily wear" className="biz__img-overlap" />
              </div>
            </motion.div>

            <motion.div className="biz__text" initial="hidden" whileInView="visible"
              viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.8, delay: 0.2 }}>
              <span className="section-label">Since 1985</span>
              <h2 className="section-title">Our Heritage<br /><span className="gold-text">Story</span></h2>
              <div className="divider" />

              <div className="biz__stats">
                <div className="biz__stat">
                  <span className="biz__stat-value">40+</span>
                  <span className="biz__stat-label">Years Trust</span>
                </div>
                <div className="biz__stat">
                  <span className="biz__stat-value">3</span>
                  <span className="biz__stat-label">Generations</span>
                </div>
                <div className="biz__stat">
                  <span className="biz__stat-value">BIS</span>
                  <span className="biz__stat-label">Hallmarked</span>
                </div>
              </div>

              <p className="biz__desc">
                For over four decades, New Prakash Jewellers has been the trusted name in Kurla West
                for pure gold and silver jewellery. Every piece is handcrafted with precision, carrying
                forward a legacy of trust, purity, and exceptional craftsmanship.
              </p>
              <ul className="biz__features">
                {[
                  'BIS Hallmark Certified Jewellery',
                  'Custom Bridal Collections',
                  'Transparent Making Charges',
                  '11+1 Gold Savings Scheme',
                ].map(f => (
                  <li key={f}>
                    <span className="biz__feature-dot" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="biz__rating">
                <div className="biz__stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(BUSINESS.rating) ? '#b8860b' : 'none'}
                      color="#b8860b" strokeWidth={1.5} />
                  ))}
                </div>
                <span className="biz__rating-text">
                  {BUSINESS.rating} / 5 · {BUSINESS.ratingCount}+ verified reviews
                </span>
              </div>
              <div className="biz__actions">
                <a href="#collections" className="btn-dark">Shop Now</a>
                <a href="#contact" className="btn-outline">Contact Us</a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
