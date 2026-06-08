import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BUSINESS } from '@/data/businessInfo';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Gold Scheme', href: '#gold-scheme' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#" className="navbar__logo">
          <span className="navbar__logo-name">New Prakash</span>
          <span className="navbar__logo-sub">Jewellers</span>
        </a>

        <div className="navbar__links">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} className="navbar__link">{l.label}</a>
          ))}
        </div>

        <div className="navbar__right">
          <a href={`tel:${BUSINESS.phone}`} className="navbar__phone">
            <Phone size={14} />
            <span>{BUSINESS.phoneFormatted}</span>
          </a>
        </div>

        <button className="navbar__toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}>
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href={`tel:${BUSINESS.phone}`} className="navbar__mobile-phone" onClick={() => setMenuOpen(false)}>
              <Phone size={14} /> {BUSINESS.phoneFormatted}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
