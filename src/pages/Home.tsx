import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChevronDown, ChevronUp, ArrowRight, Phone, Users, Briefcase, Award } from 'lucide-react';

const Home: React.FC = () => {
  const [openBox, setOpenBox] = useState<number | null>(null);

  const expertiseAreas = [
    { label: 'Accounting & Finance', path: '/expertise/accounting-finance', icon: '💰' },
    { label: 'Administrative', path: '/expertise/administrative', icon: '📋' },
    { label: 'Human Resources', path: '/expertise/human-resources', icon: '👥' },
    { label: 'Legal', path: '/expertise/legal', icon: '⚖️' },
    { label: 'Sales & Marketing', path: '/expertise/sales-marketing', icon: '📈' },
  ];

  const employerBoxes = [
    {
      title: 'Direct Hire Contingent Search',
      shortDesc: 'Find top-tier permanent talent aligned with your business needs.',
      fullContent: (
        <div style={{ display: 'flex', gap: 30, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <p style={{ marginBottom: 15, lineHeight: 1.8 }}>
              Our Direct Hire Contingent Search service is designed to help you find top-tier talent for permanent, full-time positions in Accounting, Finance, and Administrative roles. We take the time to thoroughly understand your business needs, team dynamics, and job requirements, ensuring we identify candidates who are the perfect fit.
            </p>
            <p style={{ lineHeight: 1.8 }}>
              With our contingency model, you only pay once we successfully place a candidate, ensuring that our interests are aligned with yours. Whether you're seeking a senior-level executive or a skilled professional, we're committed to delivering highly qualified candidates who will make an immediate impact in your organization.
            </p>
          </div>
          <div style={{ width: 220, flexShrink: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=400&q=80"
              alt="Professional office"
              style={{ width: '100%', borderRadius: 8, objectFit: 'cover', height: 180 }}
            />
          </div>
        </div>
      ),
    },
    {
      title: 'Temporary Job Placement',
      shortDesc: 'Flexible staffing solutions for short-term or project-based needs.',
      fullContent: (
        <div style={{ display: 'flex', gap: 30, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <p style={{ marginBottom: 15, lineHeight: 1.8 }}>
              Our Temporary Job Placement service provides businesses with flexible staffing solutions for short-term or project-based needs in Accounting, Finance, and Administrative roles. Whether you're experiencing seasonal demand, covering for an employee on leave, or need extra support for a specific project, we quickly connect you with qualified professionals who can step in and make an immediate impact.
            </p>
            <p style={{ lineHeight: 1.8 }}>
              We handle all aspects of the hiring process, from candidate sourcing and screening to payroll and benefits management, so you can focus on running your business. Our extensive pool of skilled candidates ensures that you have access to the right talent, when you need it, without the long-term commitment.
            </p>
          </div>
          <div style={{ width: 220, flexShrink: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80"
              alt="Office team"
              style={{ width: '100%', borderRadius: 8, objectFit: 'cover', height: 180 }}
            />
          </div>
        </div>
      ),
    },
    {
      title: 'Temporary to Hire Job Placement',
      shortDesc: 'Evaluate candidates before making a permanent commitment.',
      fullContent: (
        <div style={{ display: 'flex', gap: 30, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <p style={{ marginBottom: 15, lineHeight: 1.8 }}>
              Our Temporary to Hire Job Placement service offers the perfect balance of flexibility and long-term potential. This service allows you to evaluate a candidate's skills and fit within your team before making a permanent commitment. We place qualified professionals in temporary positions within Accounting, Finance, and Administrative roles, giving you the opportunity to assess their performance, work ethic, and cultural fit over a designated trial period.
            </p>
            <p style={{ lineHeight: 1.8 }}>
              Once the temporary assignment is complete, you have the option to transition the candidate into a full-time, permanent position. This approach minimizes hiring risks while ensuring you secure the right talent.
            </p>
          </div>
          <div style={{ width: 220, flexShrink: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80"
              alt="Team meeting"
              style={{ width: '100%', borderRadius: 8, objectFit: 'cover', height: 180 }}
            />
          </div>
        </div>
      ),
    },
  ];

  const stats = [
    { icon: <Award size={32} color="#C41E3A" />, number: '100+', label: 'Years Combined Experience' },
    { icon: <Users size={32} color="#C41E3A" />, number: '1000+', label: 'Candidates Placed' },
    { icon: <Briefcase size={32} color="#C41E3A" />, number: '20+', label: 'Years in Business' },
    { icon: <Phone size={32} color="#C41E3A" />, number: '5', label: 'Areas of Expertise' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Staffing Solutions</h1>
            <h2 style={styles.heroSubtitle}>Administrative, Accounting, Finance</h2>
            <p style={styles.heroText}>
              Connecting Kansas City's top talent with industry-leading employers since 2004.
            </p>
            <div style={styles.heroButtons}>
              <Link to="/jobs" style={styles.heroBtnPrimary}>Job Openings</Link>
              <Link to="/employer-services" style={styles.heroBtnOutline}>Employer Services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Kansas City's Leading Banner */}
      <div style={styles.leadingBanner}>
        <div style={styles.container}>
          <h2 style={styles.leadingText}>Kansas City's Leading Staffing Firm For Accounting And Administrative Placement</h2>
        </div>
      </div>

      {/* Red Checkmarks Section */}
      <section style={styles.checkmarksSection}>
        <div style={styles.container}>
          <div style={styles.checkmarksGrid}>
            {[
              'Accounting',
              'Finance',
              'Administrative',
              'Legal',
              'Sales',
              'Human Resources',
            ].map((item) => (
              <div key={item} style={styles.checkmarkItem}>
                <CheckCircle size={22} color="#C41E3A" style={{ flexShrink: 0 }} />
                <span style={styles.checkmarkText}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={styles.statsSection}>
        <div style={styles.container}>
          <div style={styles.statsGrid}>
            {stats.map((stat, i) => (
              <div key={i} style={styles.statCard}>
                {stat.icon}
                <div style={styles.statNumber}>{stat.number}</div>
                <div style={styles.statLabel}>{stat.label}</div>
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
          <div style={styles.expertiseGrid}>
            {expertiseAreas.map((area) => (
              <Link key={area.path} to={area.path} style={styles.expertiseCard}>
                <div style={styles.expertiseIcon}>{area.icon}</div>
                <h3 style={styles.expertiseLabel}>{area.label}</h3>
                <ArrowRight size={16} color="#C41E3A" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={styles.whySection}>
        <div style={styles.container}>
          <div style={styles.whyGrid}>
            <div>
              <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
              <p style={styles.whyText}>
                Synergy Staffing Services is a full service temporary and temporary to hire placement firm and Synergy Search Group is a full service direct hire firm. We have a combined over 100 years of staffing experience in the areas of Accounting, Finance, Bookkeeping and Office Administration. We have the two most tenured and respected Accounting/Financial Recruiters in Kansas City with 33 and 43 years' experience, respectively.
              </p>
              <Link to="/about" style={styles.learnMoreBtn}>Learn More About Us</Link>
            </div>
            <div style={styles.whyImageContainer}>
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80"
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
          <div style={styles.boxesGrid}>
            {employerBoxes.map((box, i) => (
              <div key={i} style={styles.serviceBox}>
                <button
                  style={styles.serviceBoxHeader}
                  onClick={() => setOpenBox(openBox === i ? null : i)}
                >
                  <span style={styles.serviceBoxTitle}>{box.title}</span>
                  {openBox === i ? <ChevronUp size={20} color="#C41E3A" /> : <ChevronDown size={20} color="#C41E3A" />}
                </button>
                <p style={styles.serviceBoxDesc}>{box.shortDesc}</p>
                {openBox === i && (
                  <div style={styles.serviceBoxContent}>
                    {box.fullContent}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <div style={styles.ctaContent}>
            <h2 style={styles.ctaTitle}>Ready to Find Your Next Great Hire?</h2>
            <p style={styles.ctaText}>Connect with our team today and discover how Synergy Staffing can serve your needs.</p>
            <div style={styles.ctaButtons}>
              <Link to="/contact" style={styles.ctaBtnPrimary}>Inquire Now</Link>
              <Link to="/jobs" style={styles.ctaBtnOutline}>View Job Openings</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  hero: {
    background: 'linear-gradient(135deg, #0f1f3d 0%, #1a3a6b 50%, #2c5aa0 100%)',
    minHeight: '70vh',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  heroOverlay: {
    width: '100%',
    padding: '80px 20px',
  },
  heroContent: {
    maxWidth: 800,
    margin: '0 auto',
    textAlign: 'center',
  },
  heroTitle: {
    color: 'white',
    fontSize: '3.5rem',
    fontFamily: 'Playfair Display, serif',
    fontWeight: '700',
    marginBottom: 15,
  },
  heroSubtitle: {
    color: '#e8c040',
    fontSize: '1.8rem',
    fontFamily: 'Playfair Display, serif',
    fontWeight: '600',
    marginBottom: 20,
  },
  heroText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: '1.1rem',
    marginBottom: 35,
    lineHeight: 1.7,
  },
  heroButtons: {
    display: 'flex',
    gap: 15,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  heroBtnPrimary: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '1rem',
  },
  heroBtnOutline: {
    background: 'transparent',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '1rem',
    border: '2px solid white',
  },
  leadingBanner: {
    background: '#C41E3A',
    padding: '18px 20px',
    textAlign: 'center',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  leadingText: {
    color: 'white',
    fontSize: '1.3rem',
    fontFamily: 'Playfair Display, serif',
    fontWeight: '600',
  },
  checkmarksSection: {
    padding: '30px 20px',
    background: '#f8f9fa',
    borderBottom: '1px solid #e0e0e0',
  },
  checkmarksGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 20,
    justifyContent: 'center',
    maxWidth: 1200,
    margin: '0 auto',
  },
  checkmarkItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  checkmarkText: {
    fontWeight: '600',
    color: '#C41E3A',
    fontSize: '1rem',
  },
  statsSection: {
    padding: '50px 20px',
    background: 'white',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 30,
    textAlign: 'center',
  },
  statCard: {
    padding: '30px 20px',
    borderRadius: 8,
    border: '1px solid #e0e0e0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1a3a6b',
    fontFamily: 'Playfair Display, serif',
  },
  statLabel: {
    color: '#666',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
  expertiseSection: {
    padding: '70px 20px',
    background: '#f8f9fa',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: 50,
  },
  sectionTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2.2rem',
    color: '#1a3a6b',
    marginBottom: 15,
  },
  sectionSubtitle: {
    color: '#666',
    fontSize: '1.05rem',
    maxWidth: 700,
    margin: '0 auto',
    lineHeight: 1.7,
  },
  expertiseGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 20,
  },
  expertiseCard: {
    background: 'white',
    borderRadius: 8,
    padding: '30px 20px',
    textAlign: 'center',
    textDecoration: 'none',
    border: '2px solid #e0e0e0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  expertiseIcon: {
    fontSize: '2.5rem',
  },
  expertiseLabel: {
    color: '#1a3a6b',
    fontSize: '1rem',
    fontWeight: '600',
    fontFamily: 'Inter, sans-serif',
  },
  whySection: {
    padding: '70px 20px',
    background: 'white',
  },
  whyGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 60,
    alignItems: 'center',
  },
  whyText: {
    color: '#555',
    lineHeight: 1.8,
    marginBottom: 25,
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
  whyImageContainer: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  whyImage: {
    width: '100%',
    height: 350,
    objectFit: 'cover',
    borderRadius: 8,
  },
  servicesSection: {
    padding: '70px 20px',
    background: '#f8f9fa',
  },
  boxesGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  serviceBox: {
    background: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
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
    fontSize: '1.1rem',
    fontWeight: '600',
    fontFamily: 'Playfair Display, serif',
  },
  serviceBoxDesc: {
    padding: '12px 24px',
    color: '#666',
    fontSize: '0.95rem',
    borderBottom: '1px solid #f0f0f0',
  },
  serviceBoxContent: {
    padding: '20px 24px',
    borderTop: '2px solid #C41E3A',
  },
  ctaSection: {
    background: 'linear-gradient(135deg, #1a3a6b, #2c5aa0)',
    padding: '70px 20px',
    textAlign: 'center',
  },
  ctaContent: {
    maxWidth: 600,
    margin: '0 auto',
  },
  ctaTitle: {
    color: 'white',
    fontSize: '2rem',
    fontFamily: 'Playfair Display, serif',
    marginBottom: 15,
  },
  ctaText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: '1rem',
    marginBottom: 30,
    lineHeight: 1.7,
  },
  ctaButtons: {
    display: 'flex',
    gap: 15,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  ctaBtnPrimary: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '1rem',
  },
  ctaBtnOutline: {
    background: 'transparent',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '1rem',
    border: '2px solid white',
  },
};

export default Home;
