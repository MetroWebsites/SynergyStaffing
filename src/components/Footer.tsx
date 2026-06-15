import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerMain}>
        <div style={styles.container}>
          <div style={styles.grid}>
            {/* Brand */}
            <div style={styles.col}>
              <div style={styles.logoContainer}>
                <div style={styles.logoTop}>SYNERGY STAFFING</div>
                <div style={styles.logoBottom}>& SEARCH GROUP</div>
              </div>
              <p style={styles.tagline}>Kansas City's Leading Staffing Firm for Accounting and Administrative Placement</p>
              <div style={styles.socialLinks}>
                <a
                  href="https://www.linkedin.com/company/synergy-staffing-and-search-group/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.socialLink}
                  aria-label="LinkedIn"
                >
                  <span style={{ fontWeight: 700, fontSize: 12 }}>in</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div style={styles.col}>
              <h4 style={styles.colTitle}>Quick Links</h4>
              <ul style={styles.linkList}>
                <li><Link to="/" style={styles.footerLink}>Home</Link></li>
                <li><Link to="/about" style={styles.footerLink}>About Us</Link></li>
                <li><Link to="/team" style={styles.footerLink}>Our Team</Link></li>
                <li><Link to="/employer-services" style={styles.footerLink}>Employer Services</Link></li>
                <li><Link to="/candidate-center" style={styles.footerLink}>Candidate Center</Link></li>
                <li><Link to="/jobs" style={styles.footerLink}>Job Openings</Link></li>
                <li><Link to="/contact" style={styles.footerLink}>Contact Us</Link></li>
              </ul>
            </div>

            {/* Areas of Expertise */}
            <div style={styles.col}>
              <h4 style={styles.colTitle}>Areas of Expertise</h4>
              <ul style={styles.linkList}>
                <li><Link to="/expertise/accounting-finance" style={styles.footerLink}>Accounting & Finance</Link></li>
                <li><Link to="/expertise/administrative" style={styles.footerLink}>Administrative</Link></li>
                <li><Link to="/expertise/human-resources" style={styles.footerLink}>Human Resources</Link></li>
                <li><Link to="/expertise/legal" style={styles.footerLink}>Legal</Link></li>
                <li><Link to="/expertise/sales-marketing" style={styles.footerLink}>Sales & Marketing</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div style={styles.col}>
              <h4 style={styles.colTitle}>Contact Us</h4>
              <ul style={styles.contactList}>
                <li style={styles.contactItem}>
                  <MapPin size={16} style={styles.contactIcon} />
                  <div>
                    <div>9900 W. 109th St. Suite 250</div>
                    <div>Overland Park, KS 66210</div>
                  </div>
                </li>
                <li style={styles.contactItem}>
                  <Phone size={16} style={styles.contactIcon} />
                  <span>(913) 312-2300</span>
                </li>
                <li style={styles.contactItem}>
                  <Mail size={16} style={styles.contactIcon} />
                  <a href="mailto:info@synergystaffingkc.com" style={styles.footerLink}>
                    info@synergystaffingkc.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div style={styles.footerBottom}>
        <div style={styles.container}>
          <p style={styles.copyright}>
            © {new Date().getFullYear()} Synergy Staffing & Search Group. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  footer: {
    background: '#0f1f3d',
    color: 'rgba(255,255,255,0.85)',
  },
  footerMain: {
    padding: '60px 20px 40px',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 40,
  },
  col: {},
  logoContainer: {
    marginBottom: 12,
  },
  logoTop: {
    color: 'white',
    fontSize: '1.2rem',
    fontFamily: 'Playfair Display, serif',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  logoBottom: {
    color: '#C41E3A',
    fontSize: '0.75rem',
    fontFamily: 'Inter, sans-serif',
    fontWeight: '600',
    letterSpacing: '0.15em',
  },
  tagline: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 15,
    lineHeight: 1.5,
  },
  socialLinks: {
    display: 'flex',
    gap: 10,
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 35,
    height: 35,
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '50%',
    color: 'white',
    textDecoration: 'none',
    transition: 'background 0.2s',
  },
  colTitle: {
    color: 'white',
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: 15,
    paddingBottom: 8,
    borderBottom: '2px solid #C41E3A',
    display: 'inline-block',
    fontFamily: 'Inter, sans-serif',
  },
  linkList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  footerLink: {
    color: 'rgba(255,255,255,0.75)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.2s',
  },
  contactList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    fontSize: '0.9rem',
  },
  contactIcon: {
    color: '#C41E3A',
    marginTop: 2,
    flexShrink: 0,
  },
  footerBottom: {
    background: '#0a1628',
    padding: '15px 20px',
    textAlign: 'center',
  },
  copyright: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.5)',
    margin: 0,
  },
};

export default Footer;
