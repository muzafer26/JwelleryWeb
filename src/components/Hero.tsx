import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <img src="/hero-bg.png" alt="" className="hero__bg-img" />
        <div className="hero__bg-overlay" />
      </div>

      <div className="hero__content">
        <motion.p className="hero__subtitle-top" initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          Find the perfect jewellery
        </motion.p>

        <motion.h1 className="hero__title" initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}>
          Heritage Gold<br />With Timeless Beauty
        </motion.h1>

        <motion.p className="hero__desc" initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}>
          Three generations of craftsmanship. Handcrafted jewellery for life's most precious moments.
        </motion.p>

        <motion.div className="hero__actions" initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1 }}>
          <a href="#collections" className="hero__btn-primary">Shop Now</a>
          <a href="#gold-scheme" className="hero__btn-secondary">View More</a>
        </motion.div>
      </div>

      <motion.div className="hero__scroll" initial={{ opacity: 0 }}
        animate={{ opacity: 1 }} transition={{ delay: 2 }}>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
