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

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setExpertiseOpen(false);
    setAboutOpen(false);
  }, [location.pathname]);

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

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <style>{`
        @media (max-width: 960px) {
          .nav-desktop-menu { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
        }
        @media (min-width: 961px) {
          .nav-mobile-toggle { display: none !important; }
          .nav-mobile-menu { display: none !important; }
        }
        .nav-dropdown-item:hover { background: #f0f4ff !important; color: #1a3a6b !important; }
        .nav-link-item:hover { color: #C41E3A !important; }
      `}</style>
      <nav style={styles.nav}>
        {/* Top bar */}
        <div style={styles.topBar}>
          <div style={styles.topBarInner}>
            <span style={styles.topBarText}>
              <Phone size={13} style={{ marginRight: 5 }} />
              (913) 312-2300 &nbsp;|&nbsp; info@synergystaffingkc.com
            </span>
          </div>
        </div>

        {/* Main nav */}
        <div style={styles.mainNav}>
          <div style={styles.navInner}>
            {/* LOGO — actual image, large */}
            <Link to="/" style={styles.logoLink}>
              <img
                src="/images/synergy-logo.png"
                alt="Synergy Staffing Services & Search Group"
                style={styles.logoImg}
              />
            </Link>

            {/* Desktop Menu */}
            <div className="nav-desktop-menu" style={styles.desktopMenu}>
              <Link
                to="/"
                className="nav-link-item"
                style={isActive('/') ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}
              >
                Home
              </Link>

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
                        className="nav-dropdown-item"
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
                        className="nav-dropdown-item"
                        style={styles.dropdownItem}
                        onClick={() => setExpertiseOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/employer-services"
                className="nav-link-item"
                style={isActive('/employer-services') ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}
              >
                Employer Services
              </Link>
              <Link
                to="/candidate-center"
                className="nav-link-item"
                style={isActive('/candidate-center') ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}
              >
                Candidate Center
              </Link>
              <Link
                to="/jobs"
                className="nav-link-item"
                style={isActive('/jobs') ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}
              >
                Job Openings
              </Link>
              <Link to="/contact" style={styles.contactBtn}>Contact Us</Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="nav-mobile-toggle"
              style={styles.mobileToggle}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={26} color="white" /> : <Menu size={26} color="white" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="nav-mobile-menu" style={styles.mobileMenu}>
              <Link to="/" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/about" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Overview</Link>
              <Link to="/team" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Our Team</Link>
              <div style={styles.mobileSectionLabel}>Areas of Expertise</div>
              {expertiseItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{ ...styles.mobileLink, paddingLeft: 32, fontSize: '0.9rem' }}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/employer-services" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Employer Services</Link>
              <Link to="/candidate-center" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Candidate Center</Link>
              <Link to="/jobs" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Job Openings</Link>
              <Link to="/contact" style={{ ...styles.mobileLink, color: '#C41E3A', fontWeight: '600' }} onClick={() => setMenuOpen(false)}>Contact Us</Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  nav: {
    position: 'sticky' as const,
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
  },
  topBar: {
    background: '#142850',
    padding: '7px 20px',
  },
  topBarInner: {
    maxWidth: 1280,
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  topBarText: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    letterSpacing: '0.01em',
  },
  mainNav: {
    background: '#1a2e50',
    borderBottom: '3px solid #C41E3A',
  },
  navInner: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 90,
  },
  logoLink: {
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
  },
  logoImg: {
    height: 72,
    width: 'auto',
    objectFit: 'contain',
    // White background pill so logo looks clean on dark nav
    background: 'white',
    borderRadius: 6,
    padding: '6px 14px',
  },
  desktopMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
  },
  navLink: {
    color: 'rgba(255,255,255,0.88)',
    textDecoration: 'none',
    padding: '8px 11px',
    borderRadius: 4,
    fontSize: '0.88rem',
    fontWeight: '500',
    letterSpacing: '0.01em',
    transition: 'color 0.2s',
  },
  activeLink: {
    color: '#e8b4bc',
  },
  navButton: {
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.88)',
    padding: '8px 11px',
    borderRadius: 4,
    fontSize: '0.88rem',
    fontWeight: '500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    letterSpacing: '0.01em',
  },
  dropdownContainer: {
    position: 'relative',
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 4px)',
    left: 0,
    background: 'white',
    boxShadow: '0 6px 24px rgba(0,0,0,0.14)',
    borderRadius: 6,
    minWidth: 210,
    zIndex: 200,
    border: '1px solid #e0e0e0',
    borderTop: '3px solid #C41E3A',
    overflow: 'hidden',
  },
  dropdownItem: {
    display: 'block',
    padding: '11px 18px',
    color: '#333',
    textDecoration: 'none',
    fontSize: '0.9rem',
    borderBottom: '1px solid #f4f4f4',
    transition: 'background 0.15s',
  },
  contactBtn: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '9px 18px',
    borderRadius: 4,
    fontSize: '0.88rem',
    fontWeight: '600',
    marginLeft: 6,
    whiteSpace: 'nowrap',
    letterSpacing: '0.01em',
  },
  mobileToggle: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 6,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileMenu: {
    background: '#12233f',
    borderTop: '1px solid rgba(255,255,255,0.08)',
  },
  mobileLink: {
    display: 'block',
    color: 'rgba(255,255,255,0.9)',
    textDecoration: 'none',
    padding: '13px 22px',
    fontSize: '0.95rem',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    letterSpacing: '0.01em',
  },
  mobileSectionLabel: {
    color: '#C41E3A',
    padding: '10px 22px 5px',
    fontSize: '0.72rem',
    fontWeight: '700',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    background: 'rgba(0,0,0,0.15)',
  },
};

export default Navbar;
