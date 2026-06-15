import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ThumbsUp, CheckCircle } from 'lucide-react';

interface ExpertiseData {
  title: string;
  subtitle: string;
  image: string;
  intro: string;
  body: string[];
  whyTitle: string;
  whyBody: string;
  positions: string[];
  positionType: 'bullets' | 'thumbs';
  closing: string;
}

const expertiseData: { [key: string]: ExpertiseData } = {
  'accounting-finance': {
    title: 'Accounting & Finance',
    subtitle: 'Discover Top Accounting & Finance Talent—With Our Expertise',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    intro: 'At Synergy Staffing and Search Group, we understand that finding the right candidates isn\'t just about filling a position—it\'s about finding the best-fit talent that will drive your business forward. Our dedicated team of experts specializes in accounting and finance recruitment, offering a personalized approach to fully understand your company\'s needs. With access to an extensive network of top-tier professionals, we\'re committed to connecting you with candidates who align with your goals and culture.',
    body: [
      'Whether you need a temporary entry-level accountant, an experienced CFO, or anything in between, we\'re here to help. Our experienced recruiters are ready to support you in filling urgent openings, staying informed about the latest industry trends, and developing a strategic hiring plan. We\'ll walk you through each step of the process, ensuring you find the right staffing solution tailored to your needs.',
    ],
    whyTitle: 'Why Partner with Our Accounting & Finance Experts?',
    whyBody: 'We collaborate with businesses of all sizes and industries, recognizing the unique importance of each role in driving organizational success. Our team stays up-to-date on industry trends and compensation data all informed by insights from our accounting and finance division. Here are a few of the roles we help organizations fill:',
    positions: [
      'CFO', 'Controller', 'Assistant Controller', 'Accounting Manager', 'Tax Manager',
      'Senior Accountant', 'Staff Accountant', 'Tax Accountant', 'Auditor', 'Payroll Specialist',
      'Bookkeeper', 'Accounts Payable/Receivable Specialist', 'Billing Specialist',
      'Credit Analyst', 'Collections Specialist',
    ],
    positionType: 'bullets',
    closing: 'When you partner with us, you gain access to a team of professionals who are well-versed in best hiring practices and competitive salary benchmarks. Contact us today to learn more about how we can help you find the top accounting and finance talent for your organization.',
  },
  'administrative': {
    title: 'Administrative',
    subtitle: 'Discover the Right Administrative Professionals—With Our Expertise',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
    intro: 'Successful businesses know that effective administrative support is the backbone of their operations. Whether you need a temporary receptionist, a long-term project coordinator, or a permanent office manager, our seasoned experts are dedicated to understanding your needs and helping you find the perfect candidates to support your business.',
    body: [
      'We recognize the importance of sourcing the right talent for administrative roles. With our extensive network of professionals, we\'re ready to assist you in filling immediate openings. Our team can also guide you through the hiring process, ensuring you have the right strategy in place while keeping you informed about current hiring trends.',
    ],
    whyTitle: 'Why Partner with Our Administrative Experts?',
    whyBody: 'We collaborate with businesses of all sizes and industries, understanding that each administrative position plays a crucial role in the efficiency and success of an organization. Our team stays up-to-date on industry trends and compensation data, providing valuable insights informed by our expertise in the administrative sector. Below are some of the most in-demand positions we help organizations fill:',
    positions: [
      'Director of Operations', 'Office Manager', 'Project Coordinator',
      'Administrative Assistant', 'Executive Administrative Assistant', 'Receptionist',
      'Dispatcher', 'Data Processor', 'Customer Service Representative',
    ],
    positionType: 'bullets',
    closing: 'Partnering with Synergy Staffing and Search Group gives you access to our experts, who are well-versed in hiring best practices and current pay rates. Contact us today to learn more about how we can assist you in finding the right administrative talent for your business.',
  },
  'human-resources': {
    title: 'Human Resources',
    subtitle: 'Discover the Best Human Resources Talent—With Our Expertise',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80',
    intro: 'At Synergy Staffing and Search Group, we bring over 100 years of combined experience in identifying and matching top human resources talent to your organization\'s needs. We understand the critical role HR professionals play in shaping company culture, driving performance, and ensuring smooth operations. Our team is dedicated to sourcing candidates with the highest regard for confidentiality, cost-effectiveness, and urgency.',
    body: [
      'When partnering with our HR experts, you gain access to a vast network of highly qualified candidates ready to fill roles across the spectrum—from human resources generalists to compensation analysts, director-level positions, and beyond.',
    ],
    whyTitle: 'Why Partner with Our Human Resources Experts?',
    whyBody: 'We work with businesses of all sizes, recognizing the importance of each HR role in supporting an organization\'s success. Our experts keep up with the latest industry trends and salary data, sharing valuable insights through our annual salary guide and trend blogs—resources designed to keep you informed about the competitive HR landscape. Below are a few of the most popular HR roles we help organizations fill:',
    positions: [
      'Human Resources Manager/Director', 'Human Resources Generalist',
      'Compensation Specialist/Analyst', 'Benefits Specialist',
      'Talent Acquisition Partner/Corporate Recruiter',
    ],
    positionType: 'bullets',
    closing: 'By partnering with Synergy Staffing and Search Group, you gain access to a team of experts who are well-versed in hiring best practices and current pay rates. Our team is ready to help you fill your immediate HR openings or consult with you about job titles, descriptions, and compensation before posting a position. Contact us today to learn more about how we can help you find the best human resources talent for your organization.',
  },
  'legal': {
    title: 'Legal',
    subtitle: 'Discover Top Legal Talent—With Our Expertise',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
    intro: 'Successful law firms understand the importance of having dynamic and dependable legal support teams. Whether they need an entry-level Admin/Intake Specialist, a Legal Assistant to support a Partner, a seasoned Litigation Paralegal, or any other role, our team is dedicated to assisting Kansas City firms of all sizes. We recognize the critical role that paralegals and legal professionals play in a legal team, and we take pride in identifying, recruiting, and screening the best candidates. By leveraging our extensive network, we help these professionals secure meaningful, fulfilling, and lasting employment.',
    body: [],
    whyTitle: 'Some of the Most Common Legal Positions We See in the Market Today',
    whyBody: '',
    positions: [
      'Paralegal', 'Legal Assistant', 'Administrative Assistant', 'Intake Specialist',
      'Receptionist', 'Billing Specialist', 'Office Manager',
    ],
    positionType: 'thumbs',
    closing: 'Contact us today to learn how Synergy Staffing can help your law firm find the right legal talent.',
  },
  'sales-marketing': {
    title: 'Sales & Marketing',
    subtitle: 'Discover Quality Sales & Marketing Talent—With Our Expertise',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    intro: 'Recruiting the right talent can be both costly and time-consuming, especially when you need to fill positions quickly. At Synergy Staffing and Search Group, we leverage an extensive network of sales and marketing professionals to help you fill open roles—whether you\'re looking for marketing assistants, entry-level sales representatives, marketing managers, or regional sales managers. No matter where you are in the hiring process, our experts are dedicated to getting you up to speed on current trends and developing the best staffing solution for your business.',
    body: [],
    whyTitle: 'Why Partner with Our Sales & Marketing Experts?',
    whyBody: 'We work with organizations of all sizes, understanding that each sales and marketing role plays a key part in your company\'s growth and success. Our team stays up-to-date on industry trends, compensation data, and best practices through valuable resources like our annual salary guide and trend blogs, driven by insights from our sales and marketing division. Below are a few of the most sought-after positions we help businesses fill:',
    positions: [
      'Sales Manager', 'Marketing Manager', 'Sales Representative',
      'Inside Sales Representative', 'Digital Marketing Manager', 'Media Buyer',
    ],
    positionType: 'bullets',
    closing: 'Partnering with Synergy Staffing and Search Group gives you access to a team of professionals who are experts in recruiting sales and marketing talent. Whether you need to fill an immediate job opening or would like to explore our extensive network. Contact us today to learn more about how we can support you in finding the best sales and marketing talent for your business.',
  },
};

const ExpertisePage: React.FC = () => {
  const { specialty } = useParams<{ specialty: string }>();
  const data = expertiseData[specialty || ''];

  if (!data) {
    return (
      <div style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Page not found</h2>
        <Link to="/" style={{ color: '#C41E3A' }}>Return Home</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>{data.title}</h1>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.breadcrumbLink}>Home</Link> »{' '}
          <Link to="/expertise/accounting-finance" style={styles.breadcrumbLink}>Areas of Expertise</Link> » {data.title}
        </div>
      </div>

      {/* Main Content */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.grid}>
            <div>
              <h2 style={styles.subtitle}>{data.subtitle}</h2>
              <p style={styles.paragraph}>{data.intro}</p>
              {data.body.map((para, i) => (
                <p key={i} style={styles.paragraph}>{para}</p>
              ))}

              <h3 style={styles.whyTitle}>{data.whyTitle}</h3>
              {data.whyBody && <p style={styles.paragraph}>{data.whyBody}</p>}

              <div style={styles.positionsList}>
                {data.positions.map((pos, i) => (
                  <div key={i} style={styles.positionItem}>
                    {data.positionType === 'thumbs' ? (
                      <ThumbsUp size={18} color="#C41E3A" style={{ flexShrink: 0 }} />
                    ) : (
                      <CheckCircle size={18} color="#C41E3A" style={{ flexShrink: 0 }} />
                    )}
                    <span>{pos}</span>
                  </div>
                ))}
              </div>

              <p style={styles.paragraph}>{data.closing}</p>
              <Link to="/contact" style={styles.contactBtn}>Contact Us Today</Link>
            </div>
            <div>
              <img src={data.image} alt={data.title} style={styles.image} />
              <div style={styles.ctaCard}>
                <h3 style={styles.ctaCardTitle}>Ready to Find Top Talent?</h3>
                <p style={styles.ctaCardText}>
                  Our recruiters are available to discuss your specific hiring needs.
                </p>
                <Link to="/contact" style={styles.ctaCardBtn}>Get Started</Link>
                <div style={styles.ctaCardContact}>
                  <strong>Call us:</strong>{' '}
                  <a href="tel:9133122300" style={{ color: '#C41E3A', textDecoration: 'none' }}>
                    (913) 312-2300
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Expertise Areas */}
      <section style={styles.otherSection}>
        <div style={styles.container}>
          <h2 style={styles.otherTitle}>Explore Other Areas of Expertise</h2>
          <div style={styles.otherGrid}>
            {Object.entries(expertiseData)
              .filter(([key]) => key !== specialty)
              .map(([key, item]) => (
                <Link key={key} to={`/expertise/${key}`} style={styles.otherCard}>
                  <h3 style={styles.otherCardTitle}>{item.title}</h3>
                  <p style={styles.otherCardDesc}>{item.intro.substring(0, 100)}...</p>
                </Link>
              ))}
          </div>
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
    gridTemplateColumns: '1fr 380px',
    gap: 50,
    alignItems: 'start',
  },
  subtitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.6rem',
    color: '#C41E3A',
    marginBottom: 20,
    lineHeight: 1.3,
  },
  paragraph: {
    color: '#555',
    lineHeight: 1.8,
    marginBottom: 18,
    fontSize: '1rem',
  },
  whyTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.3rem',
    color: '#1a3a6b',
    marginBottom: 12,
    marginTop: 10,
  },
  positionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    marginBottom: 25,
  },
  positionItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    color: '#444',
    fontSize: '0.95rem',
  },
  contactBtn: {
    display: 'inline-block',
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '12px 28px',
    borderRadius: 4,
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  image: {
    width: '100%',
    height: 280,
    objectFit: 'cover',
    borderRadius: 8,
    marginBottom: 20,
  },
  ctaCard: {
    background: '#1a3a6b',
    borderRadius: 8,
    padding: '25px',
    color: 'white',
  },
  ctaCardTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.2rem',
    color: 'white',
    marginBottom: 10,
  },
  ctaCardText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '0.9rem',
    lineHeight: 1.6,
    marginBottom: 15,
  },
  ctaCardBtn: {
    display: 'block',
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '11px 20px',
    borderRadius: 4,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 15,
    fontSize: '0.95rem',
  },
  ctaCardContact: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '0.9rem',
    textAlign: 'center',
  },
  otherSection: {
    padding: '60px 20px',
    background: '#f8f9fa',
  },
  otherTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.8rem',
    color: '#1a3a6b',
    textAlign: 'center',
    marginBottom: 35,
  },
  otherGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 20,
  },
  otherCard: {
    background: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    padding: '20px',
    textDecoration: 'none',
    transition: 'transform 0.2s',
    display: 'block',
    borderTop: '3px solid #C41E3A',
  },
  otherCardTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1rem',
    color: '#1a3a6b',
    marginBottom: 8,
  },
  otherCardDesc: {
    color: '#666',
    fontSize: '0.85rem',
    lineHeight: 1.5,
  },
};

export default ExpertisePage;
