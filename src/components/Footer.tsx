import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerMain}>
        <div style={styles.container}>
          <div className="footer-grid" style={styles.grid}>
            {/* Brand */}
            <div>
              <Link to="/" style={styles.logoLink}>
                <img
                  src="/images/synergy-logo.png"
                  alt="Synergy Staffing & Search Group"
                  style={styles.logoImg}
                />
              </Link>
              <p style={styles.tagline}>
                Kansas City's Leading Staffing Firm for Accounting and Administrative Placement
              </p>
              <div style={styles.socialLinks}>
                <a
                  href="https://www.linkedin.com/company/synergy-staffing-and-search-group/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.socialLink}
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <span style={styles.liIcon}>in</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={styles.colTitle}>Quick Links</h4>
              <ul style={styles.linkList}>
                {[
                  { to: '/', label: 'Home' },
                  { to: '/about', label: 'About Us' },
                  { to: '/team', label: 'Our Team' },
                  { to: '/employer-services', label: 'Employer Services' },
                  { to: '/candidate-center', label: 'Candidate Center' },
                  { to: '/jobs', label: 'Job Openings' },
                  { to: '/contact', label: 'Contact Us' },
                ].map(item => (
                  <li key={item.to}>
                    <Link to={item.to} style={styles.footerLink}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas of Expertise */}
            <div>
              <h4 style={styles.colTitle}>Areas of Expertise</h4>
              <ul style={styles.linkList}>
                {[
                  { to: '/expertise/accounting-finance', label: 'Accounting & Finance' },
                  { to: '/expertise/administrative', label: 'Administrative' },
                  { to: '/expertise/human-resources', label: 'Human Resources' },
                  { to: '/expertise/legal', label: 'Legal' },
                  { to: '/expertise/sales-marketing', label: 'Sales & Marketing' },
                ].map(item => (
                  <li key={item.to}>
                    <Link to={item.to} style={styles.footerLink}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 style={styles.colTitle}>Contact Us</h4>
              <div style={styles.contactList}>
                <div style={styles.contactItem}>
                  <MapPin size={15} color="#C41E3A" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div style={styles.contactText}>
                    <div>9900 W. 109th St. Suite 250</div>
                    <div>Overland Park, KS 66210</div>
                  </div>
                </div>
                <div style={styles.contactItem}>
                  <Phone size={15} color="#C41E3A" style={{ flexShrink: 0 }} />
                  <a href="tel:9133122300" style={styles.footerLink}>913-312-2300</a>
                </div>
                <div style={styles.contactItem}>
                  <Mail size={15} color="#C41E3A" style={{ flexShrink: 0 }} />
                  <a href="mailto:info@synergystaffingkc.com" style={styles.footerLink}>
                    info@synergystaffingkc.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={styles.footerBottom}>
        <p style={styles.copyright}>
          © {new Date().getFullYear()} Synergy Staffing Services &amp; Search Group. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  footer: {
    background: '#0f1f3d',
    color: 'rgba(255,255,255,0.82)',
  },
  footerMain: {
    padding: '56px 20px 40px',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  grid: {
    /* handled by CSS class footer-grid */
  },
  logoLink: {
    textDecoration: 'none',
    display: 'inline-block',
    marginBottom: 14,
  },
  logoImg: {
    height: 60,
    width: 'auto',
    objectFit: 'contain',
    background: 'white',
    borderRadius: 5,
    padding: '5px 12px',
    display: 'block',
  },
  tagline: {
    fontSize: '0.84rem',
    color: 'rgba(255,255,255,0.62)',
    marginBottom: 16,
    lineHeight: 1.6,
    maxWidth: 260,
  },
  socialLinks: {
    display: 'flex',
    gap: 10,
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 34,
    height: 34,
    background: '#0077b5',
    borderRadius: '50%',
    color: 'white',
    textDecoration: 'none',
  },
  liIcon: {
    fontWeight: '900',
    fontSize: '0.95rem',
    fontFamily: 'Inter, sans-serif',
    letterSpacing: '-0.02em',
  },
  colTitle: {
    color: 'white',
    fontSize: '0.95rem',
    fontWeight: '700',
    marginBottom: 16,
    paddingBottom: 8,
    borderBottom: '2px solid #C41E3A',
    display: 'inline-block',
    fontFamily: 'Inter, sans-serif',
    letterSpacing: '0.02em',
  },
  linkList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 9,
  },
  footerLink: {
    color: 'rgba(255,255,255,0.7)',
    textDecoration: 'none',
    fontSize: '0.88rem',
    lineHeight: 1.4,
  },
  contactList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
  },
  contactText: {
    fontSize: '0.88rem',
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 1.5,
  },
  footerBottom: {
    background: '#091628',
    padding: '14px 20px',
    textAlign: 'center',
    borderTop: '1px solid rgba(255,255,255,0.06)',
  },
  copyright: {
    fontSize: '0.82rem',
    color: 'rgba(255,255,255,0.4)',
    margin: 0,
  },
};

export default Footer;
