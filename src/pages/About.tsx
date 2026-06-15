import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div>
      {/* Page Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>About Us</h1>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.breadcrumbLink}>Home</Link> » About Us
        </div>
      </div>

      {/* Overview Section */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.grid}>
            <div>
              <h2 style={styles.sectionTitle}>Overview</h2>
              <p style={styles.paragraph}>
                Synergy Staffing Services is a full service temporary and temporary to hire placement firm and Synergy Search Group is a full service direct hire firm. We have a combined over 100 years of staffing experience in the areas of Accounting, Finance, Bookkeeping and Office Administration.
              </p>
              <p style={styles.paragraph}>
                At Synergy Staffing and Search Group, we are committed to creating exceptional partnerships with our clients, which allows us to provide first-class service while upholding the highest standards of professionalism and ethics.
              </p>
              <p style={styles.paragraph}>
                We constantly strive to establish and maintain relationships with the most talented candidates within our specialties of accounting, bookkeeping and administration in the marketplace. Our recruiters focus on that objective daily and are experts in bringing these individuals directly to you. For over 100 years, our recruiters have placed Kansas City's top talent with some of the area's finest employers. Our years of experience in candidate sourcing and recruiting combined with the latest techniques in interviewing and screening, enables us to continually satisfy our clients' employment needs.
              </p>
              <p style={styles.paragraph}>
                At Synergy Staffing and Search Group, we understand that one size does not fit all. Our recruiters are eager to discuss the variety of options available to resolve your individual employment challenges.
              </p>
              <p style={styles.paragraph}>
                We look forward to partnering with you and providing you with access to the finest Accounting and Administrative professionals the Kansas City market has to offer.
              </p>
            </div>
            <div style={styles.imageContainer}>
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80"
                alt="Professional office"
                style={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section style={styles.missionSection}>
        <div style={styles.container}>
          <div style={styles.missionGrid}>
            <div style={styles.missionCard}>
              <div style={styles.missionIcon}>🎯</div>
              <h3 style={styles.missionTitle}>Our Mission</h3>
              <p style={styles.missionText}>
                To provide exceptional staffing solutions that create lasting partnerships between talented professionals and forward-thinking organizations in the Kansas City area.
              </p>
            </div>
            <div style={styles.missionCard}>
              <div style={styles.missionIcon}>👁️</div>
              <h3 style={styles.missionTitle}>Our Vision</h3>
              <p style={styles.missionText}>
                To be the most trusted and respected staffing firm in Kansas City, known for integrity, expertise, and the quality of our candidates and client relationships.
              </p>
            </div>
            <div style={styles.missionCard}>
              <div style={styles.missionIcon}>💎</div>
              <h3 style={styles.missionTitle}>Our Values</h3>
              <p style={styles.missionText}>
                Integrity, professionalism, excellence, and a genuine commitment to understanding and meeting the unique needs of every client and candidate we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section style={styles.teamCta}>
        <div style={styles.container}>
          <h2 style={styles.teamCtaTitle}>Meet Our Team</h2>
          <p style={styles.teamCtaText}>
            Get to know the dedicated professionals who make Synergy Staffing & Search Group the premier staffing firm in Kansas City.
          </p>
          <Link to="/team" style={styles.teamCtaBtn}>View Our Team</Link>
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
  imageContainer: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 450,
    objectFit: 'cover',
    borderRadius: 8,
  },
  missionSection: {
    padding: '70px 20px',
    background: '#f8f9fa',
  },
  missionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 30,
  },
  missionCard: {
    background: 'white',
    padding: '35px 30px',
    borderRadius: 8,
    border: '1px solid #e0e0e0',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
  },
  missionIcon: {
    fontSize: '2.5rem',
    marginBottom: 15,
  },
  missionTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.4rem',
    color: '#1a3a6b',
    marginBottom: 12,
  },
  missionText: {
    color: '#666',
    lineHeight: 1.7,
    fontSize: '0.95rem',
  },
  teamCta: {
    background: 'linear-gradient(135deg, #1a3a6b, #2c5aa0)',
    padding: '60px 20px',
    textAlign: 'center',
  },
  teamCtaTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2rem',
    color: 'white',
    marginBottom: 15,
  },
  teamCtaText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: '1rem',
    marginBottom: 25,
    lineHeight: 1.7,
  },
  teamCtaBtn: {
    display: 'inline-block',
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '13px 30px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '1rem',
  },
};

export default About;
