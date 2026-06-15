import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';

const EmployerServices: React.FC = () => {
  const [openBox, setOpenBox] = useState<number | null>(null);

  const services = [
    {
      title: 'Direct Hire Contingent Search',
      shortDesc: 'Find top-tier permanent talent aligned with your business needs.',
      fullContent: (
        <div style={{ display: 'flex', gap: 30, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <p style={{ marginBottom: 15, lineHeight: 1.8, color: '#555' }}>
              Our Direct Hire Contingent Search service is designed to help you find top-tier talent for permanent, full-time positions in Accounting, Finance, and Administrative roles. We take the time to thoroughly understand your business needs, team dynamics, and job requirements, ensuring we identify candidates who are the perfect fit.
            </p>
            <p style={{ lineHeight: 1.8, color: '#555' }}>
              With our contingency model, you only pay once we successfully place a candidate, ensuring that our interests are aligned with yours. Whether you're seeking a senior-level executive or a skilled professional, we're committed to delivering highly qualified candidates who will make an immediate impact in your organization.
            </p>
          </div>
          <div style={{ width: 250, flexShrink: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=400&q=80"
              alt="Professional office"
              style={{ width: '100%', borderRadius: 8, objectFit: 'cover', height: 200 }}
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
            <p style={{ marginBottom: 15, lineHeight: 1.8, color: '#555' }}>
              Our Temporary Job Placement service provides businesses with flexible staffing solutions for short-term or project-based needs in Accounting, Finance, and Administrative roles. Whether you're experiencing seasonal demand, covering for an employee on leave, or need extra support for a specific project, we quickly connect you with qualified professionals who can step in and make an immediate impact.
            </p>
            <p style={{ lineHeight: 1.8, color: '#555' }}>
              We handle all aspects of the hiring process, from candidate sourcing and screening to payroll and benefits management, so you can focus on running your business. Our extensive pool of skilled candidates ensures that you have access to the right talent, when you need it, without the long-term commitment.
            </p>
          </div>
          <div style={{ width: 250, flexShrink: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80"
              alt="Office team"
              style={{ width: '100%', borderRadius: 8, objectFit: 'cover', height: 200 }}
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
            <p style={{ marginBottom: 15, lineHeight: 1.8, color: '#555' }}>
              Our Temporary to Hire Job Placement service offers the perfect balance of flexibility and long-term potential. This service allows you to evaluate a candidate's skills and fit within your team before making a permanent commitment. We place qualified professionals in temporary positions within Accounting, Finance, and Administrative roles, giving you the opportunity to assess their performance, work ethic, and cultural fit over a designated trial period.
            </p>
            <p style={{ lineHeight: 1.8, color: '#555' }}>
              Once the temporary assignment is complete, you have the option to transition the candidate into a full-time, permanent position. This approach minimizes hiring risks while ensuring you secure the right talent.
            </p>
          </div>
          <div style={{ width: 250, flexShrink: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80"
              alt="Team meeting"
              style={{ width: '100%', borderRadius: 8, objectFit: 'cover', height: 200 }}
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>Employer Services</h1>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.breadcrumbLink}>Home</Link> » Employer Services
        </div>
      </div>

      {/* Services Boxes at Top */}
      <section style={styles.servicesSection}>
        <div style={styles.container}>
          <p style={styles.introText}>
            For over 20 years, we've been partnering with respected companies in a variety of industries to help professionals find rewarding positions.
          </p>

          <div style={styles.boxesGrid}>
            {services.map((service, i) => (
              <div key={i} style={styles.serviceBox}>
                <button
                  style={styles.serviceBoxHeader}
                  onClick={() => setOpenBox(openBox === i ? null : i)}
                >
                  <span style={styles.serviceBoxTitle}>{service.title}</span>
                  {openBox === i ? <ChevronUp size={20} color="white" /> : <ChevronDown size={20} color="white" />}
                </button>
                <div style={styles.serviceBoxBody}>
                  <p style={styles.serviceBoxDesc}>{service.shortDesc}</p>
                  {openBox === i && (
                    <div style={styles.serviceBoxContent}>
                      {service.fullContent}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={styles.aboutSection}>
        <div style={styles.container}>
          <div style={styles.grid}>
            <div>
              <h2 style={styles.sectionTitle}>Our Commitment to You</h2>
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
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80"
                alt="Professional office"
                style={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Ready to Find Your Next Great Hire?</h2>
          <p style={styles.ctaText}>
            Contact us today to discuss your staffing needs and discover how Synergy Staffing can help.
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
  servicesSection: {
    padding: '60px 20px',
    background: 'white',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  introText: {
    fontSize: '1.1rem',
    color: '#555',
    lineHeight: 1.8,
    marginBottom: 40,
    maxWidth: 800,
  },
  boxesGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  serviceBox: {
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
    color: 'white',
  },
  serviceBoxBody: {
    background: 'white',
  },
  serviceBoxDesc: {
    padding: '14px 24px',
    color: '#666',
    fontSize: '0.95rem',
    borderBottom: '1px solid #f0f0f0',
    margin: 0,
  },
  serviceBoxContent: {
    padding: '24px',
    borderTop: '2px solid #C41E3A',
  },
  aboutSection: {
    padding: '70px 20px',
    background: '#f8f9fa',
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
  image: {
    width: '100%',
    height: 400,
    objectFit: 'cover',
    borderRadius: 8,
  },
  ctaSection: {
    background: '#C41E3A',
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
    color: 'rgba(255,255,255,0.9)',
    fontSize: '1.05rem',
    marginBottom: 25,
    lineHeight: 1.7,
  },
  ctaBtn: {
    display: 'inline-block',
    background: 'white',
    color: '#C41E3A',
    textDecoration: 'none',
    padding: '13px 32px',
    borderRadius: 4,
    fontWeight: '700',
    fontSize: '1rem',
  },
};

export default EmployerServices;
