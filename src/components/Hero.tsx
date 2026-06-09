import { motion } from 'framer-motion';
import { useGoldRates } from '@/hooks/useGoldRates';
import './Hero.css';

export default function Hero() {
  const rates = useGoldRates();

  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <img src="/hero-bg.png" alt="" className="hero__bg-img" />
        <div className="hero__bg-overlay" />
        <div className="hero__bg-vignette" />
      </div>

      <motion.div className="hero__rates-card"
        initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.6, ease: [0.23, 1, 0.32, 1] }}>
        <div className="hero__rates-card-title">Today's Rates</div>
        {[
          { label: '24K Gold', value: `₹${rates.gold24k.toLocaleString('en-IN')}/g` },
          { label: '22K Gold', value: `₹${rates.gold22k.toLocaleString('en-IN')}/g` },
          { label: '18K Gold', value: `₹${rates.gold18k.toLocaleString('en-IN')}/g` },
          { label: 'Silver 999', value: `₹${rates.silver999.toLocaleString('en-IN')}/g` },
        ].map(r => (
          <div key={r.label} className="hero__rate-row">
            <span className="hero__rate-label">{r.label}</span>
            <span className="hero__rate-value">{r.value}</span>
          </div>
        ))}
        <div className="hero__rates-card-footer">
          {rates.isLive ? '● Live' : '◻ Indicative'} · Updated today
        </div>
      </motion.div>

      <div className="hero__content">
        <motion.div className="hero__eyebrow" initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
          Since 1985 · Kurla West, Mumbai
        </motion.div>

        <motion.h1 className="hero__title" initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}>
          Heritage Gold
          <span className="hero__title-accent">with timeless beauty</span>
        </motion.h1>

        <motion.p className="hero__desc" initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1 }}>
          Three generations of craftsmanship. Handcrafted jewellery for life's most precious moments — BIS Hallmark certified.
        </motion.p>

        <motion.div className="hero__actions" initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.3 }}>
          <a href="#collections" className="hero__btn-primary">Explore Collections</a>
          <a href="#contact" className="hero__btn-secondary">Visit Our Store</a>
        </motion.div>
      </div>

      <motion.div className="hero__scroll" initial={{ opacity: 0 }}
        animate={{ opacity: 1 }} transition={{ delay: 2.4 }}>
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </motion.div>
    </section>
  );
}
