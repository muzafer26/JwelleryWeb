import { BUSINESS } from '@/data/businessInfo';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-name">{BUSINESS.name}</span>
          <span className="footer__brand-sub">Heritage Gold House</span>
        </div>
        <p className="footer__info">
          {BUSINESS.address}<br />
          Tue – Sun: 9:30 AM – 10:00 PM | {BUSINESS.phoneFormatted}
        </p>
        <p className="footer__legal">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          Gold rates are indicative and may vary. BIS Hallmark Certified.
        </p>
      </div>
    </footer>
  );
}
