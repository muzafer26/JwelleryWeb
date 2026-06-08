import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Calculator } from 'lucide-react';
import { BUSINESS, WHATSAPP_MESSAGE } from '@/data/businessInfo';
import './GoldSchemeCalculator.css';

export default function GoldSchemeCalculator() {
  const [monthly, setMonthly] = useState(5000);
  const contribution = monthly * 11;
  const bonus = monthly;
  const total = contribution + bonus;

  return (
    <section className="scheme-section" id="gold-scheme">
      <div className="scheme-section__bg">
        <div className="section">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="section-label">Save Smartly</p>
            <h2 className="section-title">11+1 Gold <span className="gold-text">Savings Scheme</span></h2>
            <div className="divider" />
            <p className="section-subtitle">
              Save monthly for 11 months and get the 12th month absolutely FREE. Use the total to buy
              jewellery of your choice from our store.
            </p>
          </motion.div>

          <motion.div className="scheme__card" initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="scheme__input-group">
              <label className="scheme__label">
                <Calculator size={16} /> Monthly Deposit
              </label>
              <div className="scheme__slider-row">
                <input type="range" min={2000} max={25000} step={500} value={monthly}
                  onChange={e => setMonthly(Number(e.target.value))} className="scheme__slider" />
                <span className="scheme__amount">₹{monthly.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="scheme__breakdown">
              <div className="scheme__bars">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className={`scheme__bar ${i === 11 ? 'scheme__bar--free' : ''}`}>
                    <span>{i === 11 ? '🎁' : i + 1}</span>
                  </div>
                ))}
              </div>
              <div className="scheme__legend">
                <span>11 months × ₹{monthly.toLocaleString('en-IN')}</span>
                <span className="scheme__legend-free">+ 12th month FREE</span>
              </div>
            </div>

            <div className="scheme__results">
              <div className="scheme__result">
                <span className="scheme__result-label">Your Contribution</span>
                <span className="scheme__result-value">₹{contribution.toLocaleString('en-IN')}</span>
              </div>
              <div className="scheme__result scheme__result--bonus">
                <span className="scheme__result-label"><Gift size={14} /> Bonus Month</span>
                <span className="scheme__result-value gold-text">+ ₹{bonus.toLocaleString('en-IN')}</span>
              </div>
              <div className="scheme__result scheme__result--total">
                <span className="scheme__result-label">Total Shopping Power</span>
                <span className="scheme__result-value scheme__total">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I'm interested in the 11+1 Gold Scheme with ₹${monthly.toLocaleString('en-IN')}/month deposit.`)}`}
              target="_blank" rel="noopener noreferrer" className="btn-dark" style={{ width: '100%', justifyContent: 'center' }}>
              Enquire on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
