import { motion } from 'framer-motion';
import { Star, BadgeCheck } from 'lucide-react';
import { REVIEWS } from '@/data/reviews';
import './CustomerReviews.css';

export default function CustomerReviews() {
  return (
    <div className="reviews__bg" id="reviews">
      <div className="reviews__inner">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Our Customers <span className="gold-text">Say</span></h2>
          <div className="divider" />
        </motion.div>
        <div className="reviews__scroll">
          <div className="reviews__track">
            {REVIEWS.map((r, i) => (
              <motion.div key={r.id} className="review-card"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                <div className="review-card__stars">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star key={si} size={14} fill={si < r.rating ? '#c9975a' : 'none'} color="#c9975a" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="review-card__text">"{r.text}"</p>
                <div className="review-card__footer">
                  <div className="review-card__avatar">{r.name.charAt(0)}</div>
                  <div>
                    <span className="review-card__name">{r.name}</span>
                    <span className="review-card__source">
                      <BadgeCheck size={12} /> {r.source === 'google' ? 'Google' : 'Justdial'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
