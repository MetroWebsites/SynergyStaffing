import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const location = useLocation();
  const expertiseRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (expertiseRef.current && !expertiseRef.current.contains(e.target as Node)) {
        setExpertiseOpen(false);
      }
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const expertiseItems = [
    { label: 'Accounting & Finance', path: '/expertise/accounting-finance' },
    { label: 'Administrative', path: '/expertise/administrative' },
    { label: 'Human Resources', path: '/expertise/human-resources' },
    { label: 'Legal', path: '/expertise/legal' },
    { label: 'Sales & Marketing', path: '/expertise/sales-marketing' },
  ];

  const aboutItems = [
    { label: 'Overview', path: '/about' },
    { label: 'Our Team', path: '/team' },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.topBar}>
        <div style={styles.topBarInner}>
          <span style={styles.topBarText}>
            <Phone size={14} style={{ marginRight: 5 }} />
            (913) 312-2300 &nbsp;|&nbsp; info@synergystaffingkc.com
          </span>
        </div>
      </div>
      <div style={styles.mainNav}>
        <div style={styles.navInner}>
          <Link to="/" style={styles.logoLink}>
            <div style={styles.logoContainer}>
              <div style={styles.logoTop}>SYNERGY STAFFING</div>
              <div style={styles.logoBottom}>& SEARCH GROUP</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div style={styles.desktopMenu}>
            <Link to="/" style={location.pathname === '/' ? {...styles.navLink, ...styles.activeLink} : styles.navLink}>Home</Link>

            {/* About Us Dropdown */}
            <div style={styles.dropdownContainer} ref={aboutRef}>
              <button
                style={styles.navButton}
                onClick={() => { setAboutOpen(!aboutOpen); setExpertiseOpen(false); }}
              >
                About Us <ChevronDown size={14} />
              </button>
              {aboutOpen && (
                <div style={styles.dropdown}>
                  {aboutItems.map(item => (
                    <Link
                      key={item.path}
                      to={item.path}
                      style={styles.dropdownItem}
                      onClick={() => setAboutOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Areas of Expertise Dropdown */}
            <div style={styles.dropdownContainer} ref={expertiseRef}>
              <button
                style={styles.navButton}
                onClick={() => { setExpertiseOpen(!expertiseOpen); setAboutOpen(false); }}
              >
                Areas of Expertise <ChevronDown size={14} />
              </button>
              {expertiseOpen && (
                <div style={styles.dropdown}>
                  {expertiseItems.map(item => (
                    <Link
                      key={item.path}
                      to={item.path}
                      style={styles.dropdownItem}
                      onClick={() => setExpertiseOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/employer-services" style={location.pathname === '/employer-services' ? {...styles.navLink, ...styles.activeLink} : styles.navLink}>Employer Services</Link>
            <Link to="/candidate-center" style={location.pathname === '/candidate-center' ? {...styles.navLink, ...styles.activeLink} : styles.navLink}>Candidate Center</Link>
            <Link to="/jobs" style={location.pathname === '/jobs' ? {...styles.navLink, ...styles.activeLink} : styles.navLink}>Job Openings</Link>
            <Link to="/contact" style={styles.contactBtn}>Contact Us</Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button style={styles.mobileToggle} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} color="white" /> : <Menu size={24} color="white" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={styles.mobileMenu}>
            <Link to="/" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/about" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Overview</Link>
            <Link to="/team" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Our Team</Link>
            <div style={styles.mobileSection}>Areas of Expertise</div>
            {expertiseItems.map(item => (
              <Link key={item.path} to={item.path} style={{...styles.mobileLink, paddingLeft: 30}} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/employer-services" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Employer Services</Link>
            <Link to="/candidate-center" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Candidate Center</Link>
            <Link to="/jobs" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Job Openings</Link>
            <Link to="/contact" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Contact Us</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  nav: {
    position: 'sticky' as const,
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
  },
  topBar: {
    background: '#1a3a6b',
    padding: '6px 20px',
  },
  topBarInner: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  topBarText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
  },
  mainNav: {
    background: '#1e2d4e',
  },
  navInner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 80,
  },
  logoLink: {
    textDecoration: 'none',
  },
  logoContainer: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: 1.1,
  },
  logoTop: {
    color: 'white',
    fontSize: '1.5rem',
    fontFamily: 'Playfair Display, serif',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  logoBottom: {
    color: '#C41E3A',
    fontSize: '0.85rem',
    fontFamily: 'Inter, sans-serif',
    fontWeight: '600',
    letterSpacing: '0.15em',
  },
  desktopMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
  },
  navLink: {
    color: 'rgba(255,255,255,0.9)',
    textDecoration: 'none',
    padding: '8px 12px',
    borderRadius: 4,
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  activeLink: {
    color: '#C41E3A',
  },
  navButton: {
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.9)',
    padding: '8px 12px',
    borderRadius: 4,
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  dropdownContainer: {
    position: 'relative',
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    background: 'white',
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    borderRadius: 4,
    minWidth: 200,
    zIndex: 100,
    border: '1px solid #e0e0e0',
  },
  dropdownItem: {
    display: 'block',
    padding: '10px 16px',
    color: '#333',
    textDecoration: 'none',
    fontSize: '0.9rem',
    borderBottom: '1px solid #f0f0f0',
    transition: 'background 0.2s',
  },
  contactBtn: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '9px 18px',
    borderRadius: 4,
    fontSize: '0.9rem',
    fontWeight: '600',
    marginLeft: 5,
  },
  mobileToggle: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'none',
    padding: 5,
  },
  mobileMenu: {
    background: '#1a2a45',
    padding: '10px 0',
  },
  mobileLink: {
    display: 'block',
    color: 'rgba(255,255,255,0.9)',
    textDecoration: 'none',
    padding: '12px 20px',
    fontSize: '0.95rem',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  mobileSection: {
    color: '#C41E3A',
    padding: '10px 20px 5px',
    fontSize: '0.8rem',
    fontWeight: '600',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
};

export default Navbar;
