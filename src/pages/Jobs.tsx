import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Briefcase, MapPin, DollarSign, Clock, Search } from 'lucide-react';

interface Job {
  id: number;
  title: string;
  type: string;
  location: string;
  pay: string;
  schedule: string;
  benefits: string[];
  description: string;
  requirements: string[];
  responsibilities: string[];
  indeedLink: string;
}

const jobs: Job[] = [
  {
    id: 1,
    title: 'Accountant - QuickBooks',
    type: 'Full-time | Direct Hire',
    location: 'Kansas City, MO (In Person)',
    pay: '$60,000 - $70,000 per year',
    schedule: 'Monday to Friday | 8 hour shift',
    benefits: ['401(k)', 'Dental insurance', 'Health insurance', 'Paid time off'],
    description: 'A highly respected law firm in Kansas City is seeking an experienced Bookkeeper or Accountant to join its growing team and manage the daily accounting functions of the firm, including Accounts Payable, Accounts Receivable, and Payroll. Extensive experience with QuickBooks is essential.',
    responsibilities: [
      'Manage Accounts Payable and Accounts Receivable',
      'Process cash applications',
      'Perform bank reconciliations',
      'Prepare journal entries',
      'Generate daily and weekly reports',
      'Assist with month-end closing procedures',
    ],
    requirements: [
      'A minimum of 3 years of experience with QuickBooks',
      '4-6 years of accounting experience preferred',
      'Excellent communication skills and strong attention to detail',
      'Proficiency in Excel and MS Office',
      'Ability to think quickly, multitask, and manage multiple deadlines',
    ],
    indeedLink: 'https://www.indeed.com/jobs?q=accountant+quickbooks&l=Kansas+City%2C+MO',
  },
  {
    id: 2,
    title: 'Accounts Payable Specialist',
    type: 'Full-time | Direct Hire',
    location: 'Kansas City, MO (In Person)',
    pay: '$53,000 - $60,000 per year',
    schedule: 'Monday to Friday',
    benefits: ['401(k)', 'Dental insurance', 'Health insurance', 'Paid time off', 'Vision insurance'],
    description: 'A rapidly growing Kansas City company is looking for an Accounts Payable Specialist to add to its team. Great work / life balance!',
    responsibilities: [
      'Process high volume accounts payable',
      'Setup vendors in the system',
      'Scan in documents for electronic filing',
      'Sort, organize, and print data from Excel spreadsheets',
      'Communicate with vendors on any discrepancies on invoices and verify they are accurate',
      'Assist in payment status requests via email or phone',
      'Other duties as assigned by the Controller',
    ],
    requirements: [
      '2+ years accounts payable experience',
      'Strong organizational skills to handle multiple detail-oriented tasks',
      'Proficiency in Microsoft Excel, Outlook, and Word',
      'Must possess strong verbal and written communication skills to serve both internal and external customers',
    ],
    indeedLink: 'https://www.indeed.com/jobs?q=accounts+payable+specialist&l=Kansas+City%2C+MO',
  },
  {
    id: 3,
    title: 'Administrative Assistant - Law Firm',
    type: 'Full-time | Direct Hire',
    location: 'Kansas City, MO (In Person)',
    pay: '$19.00 - $22.00 per hour',
    schedule: 'Monday to Friday | 40 hours per week',
    benefits: ['Dental insurance', 'Health insurance', 'Paid time off'],
    description: 'One of Kansas City\'s top law firms is looking for an Administrative Assistant to add to its growing team. In addition to handling intake calls and providing administrative assistance to the legal team, this role will be very involved in the requesting and reviewing of medical records and chronologies.',
    responsibilities: [
      'Handling intake calls, gathering pertinent facts and entering notes into the client management portal',
      'Assist with requesting and reviewing of medical records and chronologies',
      'Call prospects who have contacted the firm online, following up and monitoring progress of each inquiry',
      'Provide other administrative assistance to the legal team as needed',
      'Other legal assistant duties may be added through training including drafting correspondence, filing documents, and discovery',
    ],
    requirements: [
      'Outstanding communication and customer service skills',
      'Experience in customer service or inside sales preferred. Legal experience not required',
      'Strong organizational skills and attention to detail are critical to this role',
      'Excellent computer skills, including proficiency using Microsoft Excel',
      'Associate degree preferred',
    ],
    indeedLink: 'https://www.indeed.com/jobs?q=administrative+assistant+law+firm&l=Kansas+City%2C+MO',
  },
];

const Jobs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Direct Hire', 'Temp to Hire', 'Temporary'];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || job.type.includes(filter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      {/* Page Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>Job Openings</h1>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.breadcrumbLink}>Home</Link> » Job Openings
        </div>
      </div>

      {/* Indeed Sync Notice */}
      <div style={styles.indeedBanner}>
        <div style={styles.container}>
          <div style={styles.indeedContent}>
            <div style={styles.indeedLeft}>
              <div style={styles.indeedDot} />
              <span style={styles.indeedText}>
                <strong>Live Job Listings</strong> — Our positions are synced with Indeed.com. Click any listing to apply directly.
              </span>
            </div>
            <a
              href="https://www.indeed.com/cmp/Synergy-Staffing-Services"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.indeedBtn}
            >
              View All on Indeed <ExternalLink size={14} style={{ marginLeft: 5 }} />
            </a>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <section style={styles.filterSection}>
        <div style={styles.container}>
          <div style={styles.searchRow}>
            <div style={styles.searchBox}>
              <Search size={18} color="#999" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={styles.searchInput}
              />
            </div>
            <div style={styles.filterBtns}>
              {filters.map(f => (
                <button
                  key={f}
                  style={filter === f ? {...styles.filterBtn, ...styles.filterBtnActive} : styles.filterBtn}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Jobs List */}
      <section style={styles.jobsSection}>
        <div style={styles.container}>
          {filteredJobs.length === 0 ? (
            <div style={styles.noJobs}>
              <p>No jobs found matching your search. Please check back soon or <Link to="/contact" style={styles.contactLink}>contact us</Link> directly.</p>
            </div>
          ) : (
            <div style={styles.jobsList}>
              {filteredJobs.map(job => (
                <div key={job.id} style={styles.jobCard}>
                  <div style={styles.jobHeader}>
                    <div>
                      <h3 style={styles.jobTitle}>{job.title}</h3>
                      <div style={styles.jobMeta}>
                        <span style={styles.jobMetaItem}><Briefcase size={14} /> {job.type}</span>
                        <span style={styles.jobMetaItem}><MapPin size={14} /> {job.location}</span>
                        <span style={styles.jobMetaItem}><DollarSign size={14} /> {job.pay}</span>
                        <span style={styles.jobMetaItem}><Clock size={14} /> {job.schedule}</span>
                      </div>
                    </div>
                    <div style={styles.jobActions}>
                      <button
                        style={styles.viewBtn}
                        onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
                      >
                        {selectedJob?.id === job.id ? 'Hide Details' : 'View Details'}
                      </button>
                      <a
                        href={job.indeedLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.applyBtn}
                      >
                        Apply on Indeed <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                  <p style={styles.jobDesc}>{job.description}</p>

                  {selectedJob?.id === job.id && (
                    <div style={styles.jobDetails}>
                      <div style={styles.jobDetailsGrid}>
                        <div>
                          <h4 style={styles.detailTitle}>Responsibilities</h4>
                          <ul style={styles.detailList}>
                            {job.responsibilities.map((r, i) => (
                              <li key={i} style={styles.detailItem}>{r}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 style={styles.detailTitle}>Requirements</h4>
                          <ul style={styles.detailList}>
                            {job.requirements.map((r, i) => (
                              <li key={i} style={styles.detailItem}>{r}</li>
                            ))}
                          </ul>
                          <h4 style={{...styles.detailTitle, marginTop: 20}}>Benefits</h4>
                          <ul style={styles.detailList}>
                            {job.benefits.map((b, i) => (
                              <li key={i} style={styles.detailItem}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div style={styles.applySection}>
                        <p style={styles.applyNote}>
                          This is an exceptional opportunity with one of Kansas City's top employers. Interviews are being conducted immediately.
                        </p>
                        <a
                          href={job.indeedLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={styles.applyBtnLarge}
                        >
                          Apply Now on Indeed <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Indeed Widget Embed Section */}
          <div style={styles.indeedWidgetSection}>
            <h3 style={styles.indeedWidgetTitle}>More Positions Available on Indeed</h3>
            <p style={styles.indeedWidgetText}>
              Our job listings are automatically updated when new positions are posted on Indeed. Visit our Indeed company page to see all current openings.
            </p>
            <a
              href="https://www.indeed.com/cmp/Synergy-Staffing-Services"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.indeedLargeBtn}
            >
              View All Jobs on Indeed <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Don't See the Right Fit?</h2>
          <p style={styles.ctaText}>
            Submit your resume and we'll match you with opportunities that align with your skills and career goals.
          </p>
          <Link to="/contact" style={styles.ctaBtn}>Contact Our Team</Link>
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
  indeedBanner: {
    background: '#1a4a8b',
    padding: '14px 20px',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  indeedContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  indeedLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  indeedDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: '#4caf50',
    flexShrink: 0,
    animation: 'pulse 2s infinite',
  },
  indeedText: {
    color: 'white',
    fontSize: '0.9rem',
  },
  indeedBtn: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: 4,
    fontSize: '0.85rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: 5,
  },
  filterSection: {
    padding: '25px 20px',
    background: '#f8f9fa',
    borderBottom: '1px solid #e0e0e0',
  },
  searchRow: {
    display: 'flex',
    gap: 15,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  searchBox: {
    position: 'relative',
    flex: 1,
    minWidth: 250,
  },
  searchInput: {
    width: '100%',
    padding: '10px 14px 10px 40px',
    border: '1px solid #ddd',
    borderRadius: 6,
    fontSize: '0.95rem',
    outline: 'none',
  },
  filterBtns: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
  filterBtn: {
    padding: '8px 16px',
    border: '2px solid #1a3a6b',
    borderRadius: 4,
    background: 'white',
    color: '#1a3a6b',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '0.85rem',
  },
  filterBtnActive: {
    background: '#1a3a6b',
    color: 'white',
  },
  jobsSection: {
    padding: '40px 20px 60px',
    background: 'white',
  },
  noJobs: {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#666',
  },
  contactLink: {
    color: '#C41E3A',
    textDecoration: 'none',
    fontWeight: '600',
  },
  jobsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    marginBottom: 50,
  },
  jobCard: {
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    padding: '24px',
    background: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    borderLeft: '4px solid #C41E3A',
  },
  jobHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 20,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  jobTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.3rem',
    color: '#1a3a6b',
    marginBottom: 8,
  },
  jobMeta: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 15,
  },
  jobMetaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
    fontSize: '0.85rem',
    color: '#666',
  },
  jobActions: {
    display: 'flex',
    gap: 10,
    flexShrink: 0,
  },
  viewBtn: {
    background: 'white',
    border: '2px solid #1a3a6b',
    color: '#1a3a6b',
    padding: '8px 16px',
    borderRadius: 4,
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.85rem',
    whiteSpace: 'nowrap',
  },
  applyBtn: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: 4,
    fontSize: '0.85rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: 5,
    whiteSpace: 'nowrap',
  },
  jobDesc: {
    color: '#555',
    lineHeight: 1.7,
    fontSize: '0.95rem',
  },
  jobDetails: {
    marginTop: 20,
    borderTop: '2px solid #C41E3A',
    paddingTop: 20,
  },
  jobDetailsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 30,
    marginBottom: 20,
  },
  detailTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1rem',
    color: '#1a3a6b',
    marginBottom: 10,
    fontWeight: '600',
  },
  detailList: {
    paddingLeft: 18,
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  detailItem: {
    color: '#555',
    fontSize: '0.9rem',
    lineHeight: 1.5,
  },
  applySection: {
    background: '#f8f9fa',
    borderRadius: 8,
    padding: '20px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
    flexWrap: 'wrap',
  },
  applyNote: {
    color: '#555',
    fontSize: '0.9rem',
    lineHeight: 1.6,
    flex: 1,
  },
  applyBtnLarge: {
    background: '#C41E3A',
    color: 'white',
    textDecoration: 'none',
    padding: '12px 24px',
    borderRadius: 4,
    fontSize: '0.95rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    whiteSpace: 'nowrap',
  },
  indeedWidgetSection: {
    border: '2px dashed #1a3a6b',
    borderRadius: 12,
    padding: '40px 30px',
    textAlign: 'center',
    background: '#f0f4ff',
  },
  indeedWidgetTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.5rem',
    color: '#1a3a6b',
    marginBottom: 12,
  },
  indeedWidgetText: {
    color: '#555',
    fontSize: '0.95rem',
    lineHeight: 1.7,
    marginBottom: 20,
    maxWidth: 600,
    margin: '0 auto 20px',
  },
  indeedLargeBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: '#2557a7',
    color: 'white',
    textDecoration: 'none',
    padding: '14px 28px',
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

export default Jobs;
