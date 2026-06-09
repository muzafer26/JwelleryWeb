import { BUSINESS } from '@/data/businessInfo';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-name">{BUSINESS.name}</span>
          <span className="footer__brand-sub">Heritage Gold House</span>
          <p className="footer__brand-desc">
            Trusted jewellers in Kurla West since 1985. BIS Hallmark certified gold &amp; silver for every occasion.
          </p>
        </div>

        <div className="footer__center">
          <div className="footer__center-divider" />
        </div>

        <div className="footer__contact">
          <div className="footer__contact-item">
            <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneFormatted}</a>
          </div>
          <div className="footer__contact-item">
            Tue – Sun: 9:30 AM – 10:00 PM
          </div>
          <div className="footer__contact-item">
            Shop No 3, Opp. Patel Apartments,<br />
            Near Hari Masjid, Kurla West, Mumbai 400070
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__legal">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. Gold rates are indicative and may vary.
        </p>
        <span className="footer__badge">BIS Hallmark Certified</span>
      </div>
    </footer>
  );
}
