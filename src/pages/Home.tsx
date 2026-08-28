import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const [openBox, setOpenBox] = useState<number | null>(null);

  const expertiseAreas = [
    { label: 'Accounting & Finance', path: '/expertise/accounting-finance', icon: '💰' },
    { label: 'Administrative',       path: '/expertise/administrative',      icon: '📋' },
    { label: 'Human Resources',      path: '/expertise/human-resources',     icon: '👥' },
    { label: 'Legal',                path: '/expertise/legal',               icon: '⚖️' },
    { label: 'Sales & Marketing',    path: '/expertise/sales-marketing',     icon: '📈' },
  ];

  const employerBoxes = [
    {
      title: 'Direct Hire Contingent Search',
      shortDesc: 'Find top-tier permanent talent aligned with your business needs.',
      fullContent: (
        <div className="service-box-expand">
          <div style={{ flex: 1, minWidth: 260 }}>
            <p style={styles.expandPara}>
              Our Direct Hire Contingent Search service is designed to help you find top-tier talent for permanent, full-time positions in Accounting, Finance, and Administrative roles. We take the time to thoroughly understand your business needs, team dynamics, and job requirements, ensuring we identify candidates who are the perfect fit.
            </p>
            <p style={styles.expandPara}>
              With our contingency model, you only pay once we successfully place a candidate, ensuring that our interests are aligned with yours. Whether you're seeking a senior-level executive or a skilled professional, we're committed to delivering highly qualified candidates who will make an immediate impact in your organization.
            </p>
          </div>
          <div style={{ width: 220, flexShrink: 0 }}>
            <img src="https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=500&q=80"
              alt="Office meeting" style={styles.expandImg} />
          </div>
        </div>
      ),
    },
    {
      title: 'Temporary Job Placement',
      shortDesc: 'Flexible staffing solutions for short-term or project-based needs.',
      fullContent: (
        <div className="service-box-expand">
          <div style={{ flex: 1, minWidth: 260 }}>
            <p style={styles.expandPara}>
              Our Temporary Job Placement service provides businesses with flexible staffing solutions for short-term or project-based needs in Accounting, Finance, and Administrative roles. Whether you're experiencing seasonal demand, covering for an employee on leave, or need extra support for a specific project, we quickly connect you with qualified professionals who can step in and make an immediate impact.
            </p>
            <p style={styles.expandPara}>
              We handle all aspects of the hiring process, from candidate sourcing and screening to payroll and benefits management, so you can focus on running your business. Our extensive pool of skilled candidates ensures that you have access to the right talent, when you need it, without the long-term commitment.
            </p>
          </div>
          <div style={{ width: 220, flexShrink: 0 }}>
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80"
              alt="Office team" style={styles.expandImg} />
          </div>
        </div>
      ),
    },
    {
      title: 'Temporary to Hire Job Placement',
      shortDesc: 'Evaluate candidates before making a permanent commitment.',
      fullContent: (
        <div className="service-box-expand">
          <div style={{ flex: 1, minWidth: 260 }}>
            <p style={styles.expandPara}>
              Our Temporary to Hire Job Placement service offers the perfect balance of flexibility and long-term potential. This service allows you to evaluate a candidate's skills and fit within your team before making a permanent commitment. We place qualified professionals in temporary positions within Accounting, Finance, and Administrative roles, giving you the opportunity to assess their performance, work ethic, and cultural fit over a designated trial period.
            </p>
            <p style={styles.expandPara}>
              Once the temporary assignment is complete, you have the option to transition the candidate into a full-time, permanent position. This approach minimizes hiring risks while ensuring you secure the right talent.
            </p>
          </div>
          <div style={{ width: 220, flexShrink: 0 }}>
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&q=80"
              alt="Team meeting" style={styles.expandImg} />
          </div>
        </div>
      ),
    },
  ];

  const stats = [
    { number: '100+', label: 'Years Combined Experience', icon: '🏆' },
    { number: '1,000+', label: 'Candidates Placed', icon: '🤝' },
    { number: '20+', label: 'Years in Business', icon: '📅' },
    { number: '5', label: 'Areas of Expertise', icon: '⭐' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}>
          <div style={styles.heroContent}>
            <p style={styles.heroEyebrow}>Kansas City Staffing Professionals</p>
            <h1 className="hero-title" style={styles.heroTitle}>Staffing Solutions</h1>
            <h2 className="hero-subtitle" style={styles.heroSubtitle}>
              Administrative &bull; Accounting &bull; Finance
            </h2>
            <p style={styles.heroText}>
              Connecting Kansas City's top talent with industry-leading employers for over 20 years.
            </p>
            <div className="hero-btns">
              <Link to="/jobs" style={styles.heroBtnPrimary}>Job Openings</Link>
              <Link to="/employer-services" style={styles.heroBtnOutline}>Employer Services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Kansas City Leading Banner */}
      <div style={styles.leadingBanner}>
        <h2 style={styles.leadingText}>
          Kansas City's Leading Staffing Firm For Accounting And Administrative Placement
        </h2>
      </div>

      {/* Red Checkmarks */}
      <section style={styles.checkmarksSection}>
        <div className="checkmarks-row">
          {['Accounting', 'Finance', 'Administrative', 'Legal', 'Sales', 'Human Resources'].map(item => (
            <div key={item} style={styles.checkmarkItem}>
              <CheckCircle size={20} color="#C41E3A" style={{ flexShrink: 0 }} />
              <span style={styles.checkmarkText}>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={styles.statsSection}>
        <div style={styles.container}>
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} style={styles.statCard}>
                <div style={styles.statIcon}>{s.icon}</div>
                <div style={styles.statNumber}>{s.number}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section style={styles.expertiseSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Areas of Expertise</h2>
            <p style={styles.sectionSubtitle}>
              With over 100 years of combined experience, we've been partnering with respected companies across various industries to help professionals find rewarding positions.
            </p>
          </div>
          <div className="expertise-cards-grid">
            {expertiseAreas.map(area => (
              <Link key={area.path} to={area.path} style={styles.expertiseCard}>
                <div style={styles.expertiseIcon}>{area.icon}</div>
                <h3 style={styles.expertiseLabel}>{area.label}</h3>
                <ArrowRight size={15} color="#C41E3A" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={styles.whySection}>
        <div style={styles.container}>
          <div className="why-grid">
            <div>
              <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
              <p style={styles.whyText}>
                Synergy Staffing Services is a full service temporary and temporary to hire placement firm and Synergy Search Group is a full service direct hire firm. We have a combined over 100 years of staffing experience in the areas of Accounting, Finance, Bookkeeping and Office Administration. We have the two most tenured and respected Accounting/Financial Recruiters in Kansas City with 33 and 43 years' experience, respectively.
              </p>
              <Link to="/about" style={styles.learnMoreBtn}>Learn More About Us</Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=80"
                alt="Professional team"
                style={styles.whyImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Employer Services Expandable */}
      <section style={styles.servicesSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Employer Services</h2>
            <p style={styles.sectionSubtitle}>
              For over 20 years, we've been partnering with respected companies in a variety of industries to help professionals find rewarding positions.
            </p>
          </div>
          <div style={styles.boxesStack}>
            {employerBoxes.map((box, i) => (
              <div key={i} style={styles.serviceBox}>
                <button
                  style={styles.serviceBoxHeader}
                  onClick={() => setOpenBox(openBox === i ? null : i)}
                >
                  <span style={styles.serviceBoxTitle}>{box.title}</span>
                  {openBox === i
                    ? <ChevronUp size={20} color="rgba(255,255,255,0.9)" />
                    : <ChevronDown size={20} color="rgba(255,255,255,0.9)" />}
                </button>
                <p style={styles.serviceBoxDesc}>{box.shortDesc}</p>
                {openBox === i && (
                  <div style={styles.serviceBoxContent}>{box.fullContent}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaInner}>
          <h2 style={styles.ctaTitle}>Ready to Find Your Next Great Hire?</h2>
          <p style={styles.ctaText}>
            Connect with our team today and discover how Synergy Staffing can serve your needs.
          </p>
          <div className="hero-btns">
            <Link to="/contact" style={styles.ctaBtnPrimary}>Inquire Now</Link>
            <Link to="/jobs" style={styles.ctaBtnOutline}>View Job Openings</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  hero: {
    background: 'linear-gradient(135deg, #0f1f3d 0%, #1a3a6b 55%, #2c5aa0 100%)',
    minHeight: '72vh',
    display: 'flex',
    alignItems: 'center',
  },
  heroOverlay: {
    width: '100%',
    padding: '80px 20px',
  },
  heroContent: {
    maxWidth: 780,
    margin: '0 auto',
    textAlign: 'center',
  },
  heroEyebrow: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: '0.85rem',
    fontWeight: '600',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  heroTitle: {
    color: 'white',
    fontSize: '3.6rem',
    fontFamily: 'Playfair Display, serif',
    fontWeight: '700',
    marginBottom: 16,
    lineHeight: 1.1,
  },
  heroSubtitle: {
    color: '#e8c040',
    fontSize: '1.6rem',
    fontFamily: 'Playfair Display, serif',
    fontWeight: '600',
    marginBottom: 22,
  },
  heroText: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: '1.05rem',
    marginBottom: 36,
    lineHeight: 1.7,
  },
  heroBtnPrimary: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '0.98rem',
    letterSpacing: '0.02em',
  },
  heroBtnOutline: {
    background: 'transparent',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '0.98rem',
    border: '2px solid rgba(255,255,255,0.7)',
    letterSpacing: '0.02em',
  },
  leadingBanner: {
    background: '#C41E3A',
    padding: '18px 20px',
    textAlign: 'center',
  },
  leadingText: {
    color: 'white',
    fontSize: '1.25rem',
    fontFamily: 'Playfair Display, serif',
    fontWeight: '600',
    maxWidth: 900,
    margin: '0 auto',
  },
  checkmarksSection: {
    padding: '28px 20px',
    background: '#f8f9fa',
    borderBottom: '1px solid #e8e8e8',
  },
  checkmarkItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  checkmarkText: {
    fontWeight: '700',
    color: '#C41E3A',
    fontSize: '0.95rem',
    letterSpacing: '0.02em',
  },
  statsSection: {
    padding: '50px 20px',
    background: 'white',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  statCard: {
    padding: '28px 18px',
    borderRadius: 8,
    border: '1px solid #e8e8e8',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    textAlign: 'center',
    background: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  },
  statIcon: {
    fontSize: '1.8rem',
  },
  statNumber: {
    fontSize: '2.2rem',
    fontWeight: '700',
    color: '#1a3a6b',
    fontFamily: 'Playfair Display, serif',
    lineHeight: 1,
  },
  statLabel: {
    color: '#777',
    fontSize: '0.85rem',
    fontWeight: '500',
  },
  expertiseSection: {
    padding: '70px 20px',
    background: '#f8f9fa',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: 44,
  },
  sectionTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2.1rem',
    color: '#1a3a6b',
    marginBottom: 14,
  },
  sectionSubtitle: {
    color: '#666',
    fontSize: '1rem',
    maxWidth: 680,
    margin: '0 auto',
    lineHeight: 1.75,
  },
  expertiseCard: {
    background: 'white',
    borderRadius: 8,
    padding: '28px 18px',
    textAlign: 'center',
    textDecoration: 'none',
    border: '2px solid #e8e8e8',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  expertiseIcon: {
    fontSize: '2.2rem',
  },
  expertiseLabel: {
    color: '#1a3a6b',
    fontSize: '0.9rem',
    fontWeight: '600',
    fontFamily: 'Inter, sans-serif',
    lineHeight: 1.3,
  },
  whySection: {
    padding: '70px 20px',
    background: 'white',
  },
  whyText: {
    color: '#555',
    lineHeight: 1.82,
    marginBottom: 26,
    fontSize: '1rem',
  },
  learnMoreBtn: {
    display: 'inline-block',
    background: '#1a3a6b',
    color: 'white',
    textDecoration: 'none',
    padding: '12px 28px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  whyImage: {
    width: '100%',
    height: 360,
    objectFit: 'cover',
    borderRadius: 8,
  },
  servicesSection: {
    padding: '70px 20px',
    background: '#f8f9fa',
  },
  boxesStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  serviceBox: {
    background: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  },
  serviceBoxHeader: {
    width: '100%',
    background: '#1a3a6b',
    color: 'white',
    border: 'none',
    padding: '18px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    textAlign: 'left',
  },
  serviceBoxTitle: {
    fontSize: '1.05rem',
    fontWeight: '600',
    fontFamily: 'Playfair Display, serif',
    color: 'white',
  },
  serviceBoxDesc: {
    padding: '12px 24px',
    color: '#666',
    fontSize: '0.92rem',
    margin: 0,
  },
  serviceBoxContent: {
    padding: '22px 24px',
    borderTop: '2px solid #C41E3A',
  },
  expandPara: {
    color: '#555',
    lineHeight: 1.8,
    marginBottom: 14,
    fontSize: '0.95rem',
  },
  expandImg: {
    width: '100%',
    borderRadius: 8,
    objectFit: 'cover',
    height: 180,
  },
  ctaSection: {
    background: 'linear-gradient(135deg, #1a3a6b, #2c5aa0)',
    padding: '70px 20px',
    textAlign: 'center',
  },
  ctaInner: {
    maxWidth: 620,
    margin: '0 auto',
  },
  ctaTitle: {
    color: 'white',
    fontSize: '2rem',
    fontFamily: 'Playfair Display, serif',
    marginBottom: 14,
  },
  ctaText: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: '1rem',
    marginBottom: 30,
    lineHeight: 1.7,
  },
  ctaBtnPrimary: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '0.98rem',
  },
  ctaBtnOutline: {
    background: 'transparent',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '0.98rem',
    border: '2px solid rgba(255,255,255,0.7)',
  },
};

export default Home;
