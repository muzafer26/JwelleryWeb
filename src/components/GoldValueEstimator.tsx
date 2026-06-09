import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scale, Share2 } from 'lucide-react';
import { useGoldRates } from '@/hooks/useGoldRates';
import { BUSINESS } from '@/data/businessInfo';
import './GoldValueEstimator.css';

const KARATS = [
  { label: '24K', key: 'gold24k' as const, purity: '999' },
  { label: '22K', key: 'gold22k' as const, purity: '916' },
  { label: '18K', key: 'gold18k' as const, purity: '750' },
];

export default function GoldValueEstimator() {
  const rates = useGoldRates();
  const [karat, setKarat] = useState<'gold24k' | 'gold22k' | 'gold18k'>('gold22k');
  const [weight, setWeight] = useState('10');
  const w = parseFloat(weight) || 0;
  const rate = rates[karat];
  const value = Math.round(rate * w);
  const selected = KARATS.find(k => k.key === karat)!;

  const shareMsg = encodeURIComponent(
    `Gold Value Estimate from New Prakash Jewellers:\n${selected.label} Gold × ${w}g = ₹${value.toLocaleString('en-IN')}\nRate: ₹${rate.toLocaleString('en-IN')}/g\nCall: ${BUSINESS.phoneFormatted}`
  );

  return (
    <div className="estimator__bg" id="estimator">
      <div className="estimator__inner">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-label section-label--light">Quick Tool</span>
          <h2 className="section-title section-title--light">Gold Value <span className="gold-text">Estimator</span></h2>
          <div className="divider" />
          <p className="section-subtitle section-subtitle--light">Select karat and enter weight to get an instant estimate based on today's rates.</p>
        </motion.div>

        <motion.div className="est__card" initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="est__row">
            <div className="est__field">
              <label className="est__label">Karat</label>
              <div className="est__karats">
                {KARATS.map(k => (
                  <button key={k.key} className={`est__karat ${karat === k.key ? 'est__karat--active' : ''}`}
                    onClick={() => setKarat(k.key)}>
                    {k.label}<span>{k.purity}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="est__field">
              <label className="est__label">Weight (grams)</label>
              <div className="est__input-wrap">
                <Scale size={18} />
                <input type="number" min={0} step={0.5} value={weight}
                  onChange={e => setWeight(e.target.value)} className="est__input" placeholder="10" />
                <span className="est__unit">g</span>
              </div>
            </div>
          </div>

          <div className="est__result">
            <div className="est__result-meta">
              <span>{selected.label} Gold × {w}g @ ₹{rate.toLocaleString('en-IN')}/g</span>
              {rates.isLive && <span className="est__live-badge">● Live</span>}
            </div>
            <div className="est__value">₹{value.toLocaleString('en-IN')}</div>
          </div>

          <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${shareMsg}`}
            target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
            <Share2 size={16} /> Share on WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  );
}
