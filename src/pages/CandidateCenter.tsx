import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Search, FileText, Users, ArrowRight } from 'lucide-react';

const CandidateCenter: React.FC = () => {
  const [jobType, setJobType] = useState<string[]>([]);

  const toggleJobType = (type: string) => {
    setJobType(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const steps = [
    {
      icon: <Search size={32} color="#C41E3A" />,
      title: 'Submit Your Resume',
      desc: 'Share your background and career goals with our experienced recruiters.',
    },
    {
      icon: <Users size={32} color="#C41E3A" />,
      title: 'Meet With Our Team',
      desc: 'We\'ll get to know you personally to understand your skills and preferences.',
    },
    {
      icon: <FileText size={32} color="#C41E3A" />,
      title: 'We Match You',
      desc: 'Our recruiters work to connect you with the right opportunities.',
    },
    {
      icon: <CheckCircle size={32} color="#C41E3A" />,
      title: 'Land Your Role',
      desc: 'We support you through the offer and placement process.',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>Candidate Center</h1>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.breadcrumbLink}>Home</Link> » Candidate Center
        </div>
      </div>

      {/* Intro Section */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.grid}>
            <div>
              <h2 style={styles.sectionTitle}>Find Your Next Opportunity</h2>
              <p style={styles.paragraph}>
                At Synergy Staffing & Search Group, we work as your personal career advocate. Our experienced recruiters take the time to understand your background, goals, and preferences to match you with opportunities that fit your professional aspirations.
              </p>
              <p style={styles.paragraph}>
                Whether you're looking for a temporary position, a temp-to-hire opportunity, or a direct placement, we have access to hundreds of openings at top Kansas City companies. Let us put our network to work for you.
              </p>
              <div style={styles.checkList}>
                {['No fee to candidates', 'Confidential job search', 'Access to unadvertised positions', 'Expert interview coaching', 'Salary negotiation support'].map((item) => (
                  <div key={item} style={styles.checkItem}>
                    <CheckCircle size={18} color="#C41E3A" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" style={styles.inquireBtn}>Inquire Now</Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80"
                alt="Professional candidate"
                style={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section style={styles.stepsSection}>
        <div style={styles.container}>
          <h2 style={styles.centeredTitle}>How It Works</h2>
          <div style={styles.stepsGrid}>
            {steps.map((step, i) => (
              <div key={i} style={styles.stepCard}>
                <div style={styles.stepNumber}>{i + 1}</div>
                {step.icon}
                <h3 style={styles.stepTitle}>{step.title}</h3>
                <p style={styles.stepDesc}>{step.desc}</p>
                {i < steps.length - 1 && (
                  <div style={styles.stepArrow}>
                    <ArrowRight size={20} color="#C41E3A" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Jobs - Job Type Filter */}
      <section style={styles.searchSection}>
        <div style={styles.container}>
          <h2 style={styles.centeredTitle}>Search Jobs By Type</h2>
          <div style={styles.filterGrid}>
            {['Direct Hire', 'Temp to Hire', 'Temporary'].map((type) => (
              <label key={type} style={styles.filterLabel}>
                <input
                  type="checkbox"
                  checked={jobType.includes(type)}
                  onChange={() => toggleJobType(type)}
                  style={{ marginRight: 8 }}
                />
                <span style={{ fontWeight: '500', color: '#1a3a6b' }}>{type}</span>
              </label>
            ))}
          </div>
          <div style={styles.viewJobsContainer}>
            <Link to="/jobs" style={styles.viewJobsBtn}>
              View All Job Openings
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Ready to Take the Next Step?</h2>
          <p style={styles.ctaText}>
            Submit your resume today and let our team connect you with exciting opportunities in Kansas City.
          </p>
          <Link to="/contact" style={styles.ctaBtn}>Inquire Now</Link>
        </div>
      </section>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  pageHeader: {
    background: 'linear-gradient(135deg, #1a3a6b, #2c5aa0)',
    color: 'white',
    padding: '60px 20px',
    textAlign: 'center',
  },
  pageTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2.5rem',
    fontWeight: '600',
    color: 'white',
    marginBottom: 10,
  },
  breadcrumb: {
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.7)',
  },
  breadcrumbLink: {
    color: 'rgba(255,255,255,0.8)',
    textDecoration: 'none',
  },
  section: {
    padding: '70px 20px',
    background: 'white',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 60,
    alignItems: 'start',
  },
  sectionTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2rem',
    color: '#1a3a6b',
    marginBottom: 20,
  },
  paragraph: {
    color: '#555',
    lineHeight: 1.8,
    marginBottom: 18,
    fontSize: '1rem',
  },
  checkList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginBottom: 25,
  },
  checkItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    color: '#444',
    fontSize: '0.95rem',
  },
  inquireBtn: {
    display: 'inline-block',
    background: '#1a3a6b',
    color: 'white',
    textDecoration: 'none',
    padding: '13px 30px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '1rem',
  },
  image: {
    width: '100%',
    height: 450,
    objectFit: 'cover',
    borderRadius: 8,
  },
  stepsSection: {
    padding: '70px 20px',
    background: '#f8f9fa',
  },
  centeredTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2rem',
    color: '#1a3a6b',
    textAlign: 'center',
    marginBottom: 40,
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 30,
    position: 'relative',
  },
  stepCard: {
    background: 'white',
    padding: '30px 25px',
    borderRadius: 8,
    border: '1px solid #e0e0e0',
    textAlign: 'center',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
  },
  stepNumber: {
    position: 'absolute',
    top: -15,
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#C41E3A',
    color: 'white',
    width: 30,
    height: 30,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.9rem',
  },
  stepTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.1rem',
    color: '#1a3a6b',
  },
  stepDesc: {
    color: '#666',
    fontSize: '0.9rem',
    lineHeight: 1.6,
  },
  stepArrow: {
    position: 'absolute',
    right: -25,
    top: '50%',
    transform: 'translateY(-50%)',
  },
  searchSection: {
    padding: '60px 20px',
    background: 'white',
  },
  filterGrid: {
    display: 'flex',
    gap: 30,
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: 30,
  },
  filterLabel: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: '1rem',
    padding: '12px 20px',
    border: '2px solid #1a3a6b',
    borderRadius: 6,
    background: 'white',
  },
  viewJobsContainer: {
    textAlign: 'center',
    marginTop: 20,
  },
  viewJobsBtn: {
    display: 'inline-block',
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '1rem',
  },
  ctaSection: {
    background: 'linear-gradient(135deg, #1a3a6b, #2c5aa0)',
    padding: '60px 20px',
    textAlign: 'center',
  },
  ctaTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2rem',
    color: 'white',
    marginBottom: 15,
  },
  ctaText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: '1rem',
    marginBottom: 25,
    lineHeight: 1.7,
  },
  ctaBtn: {
    display: 'inline-block',
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '13px 32px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '1rem',
  },
};

export default CandidateCenter;
