import { useGoldRates } from '@/hooks/useGoldRates';
import './MetalTicker.css';

export default function MetalTicker() {
  const rates = useGoldRates();
  const updatedStr = rates.isLive
    ? new Date(rates.lastUpdated).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
    : rates.lastUpdated;

  const items = [
    { label: '24K Gold', value: `₹${rates.gold24k.toLocaleString('en-IN')}/g` },
    { label: '22K Gold', value: `₹${rates.gold22k.toLocaleString('en-IN')}/g` },
    { label: '18K Gold', value: `₹${rates.gold18k.toLocaleString('en-IN')}/g` },
    { label: 'Silver 999', value: `₹${rates.silver999.toLocaleString('en-IN')}/g` },
    { label: rates.isLive ? '● Live' : '◻ Static', value: updatedStr },
  ];

  const doubled = [...items, ...items];

  return (
    <div className="ticker">
      <div className="ticker__track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker__item">
            <span className="ticker__label">{item.label}</span>
            <span className={`ticker__value ${item.label === '● Live' ? 'ticker__value--live' : ''}`}>
              {item.value}
            </span>
            <span className="ticker__sep">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
