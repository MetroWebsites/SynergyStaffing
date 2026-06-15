import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, ExternalLink, X } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  title: string;
  specialties?: string;
  phone?: string;
  fax?: string;
  email?: string;
  linkedin?: string;
  photo: string;
  bio: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Brad Cohn',
    title: 'Founding Partner',
    specialties: 'Accounting, Finance & Administrative',
    phone: '(913) 312-2300',
    fax: '(913) 312-2304',
    email: 'info@synergystaffingkc.com',
    linkedin: 'https://www.linkedin.com/in/brad-cohn-2a97781/',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bio: `Brad Cohn is a Founding Partner of Synergy Staffing and Search Group. With over 43 years of experience in the staffing industry, Brad has become one of the most tenured and respected Accounting and Financial Recruiters in Kansas City. Throughout his career, Brad has developed deep expertise in connecting top accounting and finance professionals with leading companies across the Kansas City metropolitan area.

Brad's extensive network and industry knowledge allow him to consistently identify and place exceptional candidates in roles ranging from entry-level accounting positions to C-suite financial executives. His commitment to understanding each client's unique culture and requirements has made him a trusted partner to hundreds of Kansas City businesses.`,
  },
  {
    id: 2,
    name: 'Scott Rehkop',
    title: 'Founding Partner',
    specialties: 'Accounting, Bookkeeping & Administrative Professionals',
    phone: '(913) 312-2300',
    fax: '(913) 312-2304',
    email: 'scott@synergystaffingkc.com',
    linkedin: 'https://www.linkedin.com/in/scott-rehkop-bab5237',
    photo: 'https://www.genspark.ai/api/files/s/q8i87RZP',
    bio: `Scott began his career in the recruiting industry in 1992. He has a combined over 32 years in the staffing industry. He spent the first 13 years managing a large international Accounting recruiting firm and the last 20 years as a founding partner with Synergy. Scott started his career as a temporary placement recruiter and was soon promoted as a hands-on manager of the agency office.

Scott knows the entire Kansas City employment marketplace spending his initial year in the downtown Kansas City area and the bulk of his tenure managing the Overland Park office. He is a life-long resident of the Kansas City area. Scott has helped thousands of candidates secure great positions with the hundreds of decades long company relationships that he has available to tap into.

He attended the University of Kansas where he received a Bachelor's of Science degree in Business Administration with major in Finance. Over his recruiting years, he has been actively involved and held positions with the Institute of Management Accountants and the Overland Park Chamber of Commerce. Scott is widely respected in the industry for his tenure and leadership in managing two of the top employment services in Kansas City.`,
  },
  {
    id: 3,
    name: 'Lauren Vanek',
    title: 'Senior Placement Manager',
    specialties: 'Accounting, Finance, Human Resources and Administrative Positions',
    phone: '(913) 312-2300',
    fax: '(913) 312-2304',
    email: 'lauren@synergystaffingkc.com',
    linkedin: 'https://www.linkedin.com/in/laurenvanek',
    photo: 'https://www.genspark.ai/api/files/s/0oTLTOxf',
    bio: `Lauren Vanek
Senior Placement Manager | Accounting, Finance, HR, and Administrative Expertise

With nearly 18 years of experience at Synergy Staffing, Lauren is a seasoned Senior Placement Manager specializing in executive search and recruitment for accounting, finance, human resources, and administrative roles. Over the course of her career, Lauren has become a trusted partner to businesses seeking top-tier talent, consistently delivering high-quality candidates for critical positions. Lauren's deep understanding of the talent needs in these specialized fields allows her to successfully source and place professionals—ranging from financial controllers and HR Managers to senior accountants and administrative executives.

A proud Lawrence, KS native, Lauren graduated from the University of Kansas in 2003 and her strong ties to the region give her a unique understanding of the local talent market. She brings nearly two decades of recruitment experience to her role giving her the ability to understand the nuances of each client's culture and talent needs to help an organization build strong, effective teams. Lauren is passionate about providing an exceptional experience for both clients and candidates, ensuring every search is smooth and successful.`,
  },
  {
    id: 4,
    name: 'Andrew Merchant',
    title: 'Senior Placement Manager',
    specialties: 'Accounting, Administrative & Legal',
    phone: '(913) 312-2300',
    fax: '(913) 312-2304',
    email: 'info@synergystaffingkc.com',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: `Andrew has been recruiting in Kansas City for 20 years. He spent the first part of his recruiting career in management with a national staffing agency before joining the Synergy team. He grew up in St. Louis and attended the University of Missouri, graduating from UM-St Louis in 1994. He brings two decades of successful recruiting experience and enjoys helping companies find that perfect fit, even for difficult to fill positions. He is also well-known throughout the industry for his tenacious efforts in securing the best possible position for the candidates that he represents.

In addition to Accounting and Administrative positions, Andrew's specialty is working with dozens of Kansas City's law firms and helping them find just the right fit for their Paralegal and Legal Assistant positions. He has been proudly assisting great Kansas City companies with their staffing needs for Synergy since 2015.`,
  },
  {
    id: 5,
    name: 'Michael Rehkop',
    title: 'Placement Manager',
    specialties: 'Accounting and Administrative',
    phone: '(913) 312-2300',
    fax: '(913) 312-2304',
    email: 'michael@synergystaffingkc.com',
    linkedin: 'https://www.linkedin.com/in/michaelrehkop/',
    photo: 'https://www.genspark.ai/api/files/s/gKdNvCJQ',
    bio: `Michael received his Bachelor's of Science in Accounting and Finance from the University of Kansas. He has experience in the Private Equity, Wealth Management and Public Accounting industries. Michael began as a Recruiter with Synergy, utilizing his education and industry knowledge to connect with Accounting and Administrative professionals throughout Kansas City. In his current role of Placement Manager he specializes in helping companies across the KC Metro identify top talent and fulfill staffing needs from entry level positions to senior management.`,
  },
  {
    id: 6,
    name: 'Ava Stutzman',
    title: 'Office Manager',
    phone: '(913) 314-0833',
    fax: '(913) 314-1650',
    email: 'info@synergystaffingkc.com',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    bio: `Ava is currently studying at Johnson County Community College, working towards an associate's degree in Graphic Design and Marketing. She began her career at Stutzman Realty & Auction as an Office Manager and Creative Director in 2020, gaining early experience in both operations and design.

After relocation from southwest Kansas to the Kansas City area to pursue higher education and career opportunities, Ava became actively involved in the professional community as a member of BNI and several local networking groups. She joined Synergy Staffing two years ago, where she enjoys connecting with candidates and assisting the team.`,
  },
];

const Team: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <div>
      {/* Page Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>Our Team</h1>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.breadcrumbLink}>Home</Link> »{' '}
          <Link to="/about" style={styles.breadcrumbLink}>About Us</Link> » Our Team
        </div>
      </div>

      {/* Team Grid */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Meet the Synergy Team</h2>
            <p style={styles.sectionSubtitle}>
              Our experienced team of staffing professionals is dedicated to connecting Kansas City's best talent with top employers.
            </p>
          </div>
          <div style={styles.teamGrid}>
            {teamMembers.map((member) => (
              <div key={member.id} style={styles.memberCard}>
                <div style={styles.photoContainer}>
                  <img src={member.photo} alt={member.name} style={styles.photo} />
                </div>
                <div style={styles.cardContent}>
                  <h3 style={styles.memberName}>{member.name}</h3>
                  <p style={styles.memberTitle}>{member.title}</p>
                  {member.specialties && (
                    <p style={styles.memberSpecialties}>{member.specialties}</p>
                  )}
                  <button
                    style={styles.viewProfileBtn}
                    onClick={() => setSelectedMember(member)}
                  >
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile Modal */}
      {selectedMember && (
        <div style={styles.modalOverlay} onClick={() => setSelectedMember(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button style={styles.modalClose} onClick={() => setSelectedMember(null)}>
              <X size={24} />
            </button>
            <div style={styles.modalContent}>
              <div style={styles.modalLeft}>
                <img src={selectedMember.photo} alt={selectedMember.name} style={styles.modalPhoto} />
                <h2 style={styles.modalName}>{selectedMember.name}</h2>
                <p style={styles.modalTitle}>{selectedMember.title}</p>
                {selectedMember.specialties && (
                  <div style={styles.modalDetail}>
                    <span style={styles.modalLabel}>Specialties:</span>
                    <span>{selectedMember.specialties}</span>
                  </div>
                )}
                <div style={styles.modalContactInfo}>
                  {selectedMember.phone && (
                    <div style={styles.modalContact}>
                      <Phone size={14} color="#C41E3A" />
                      <span>{selectedMember.phone}</span>
                    </div>
                  )}
                  {selectedMember.fax && (
                    <div style={styles.modalContact}>
                      <Phone size={14} color="#C41E3A" />
                      <span>Fax: {selectedMember.fax}</span>
                    </div>
                  )}
                  {selectedMember.email && (
                    <div style={styles.modalContact}>
                      <Mail size={14} color="#C41E3A" />
                      <a href={`mailto:${selectedMember.email}`} style={styles.emailLink}>
                        {selectedMember.email}
                      </a>
                    </div>
                  )}
                  {selectedMember.linkedin && (
                    <div style={styles.modalContact}>
                      <ExternalLink size={14} color="#C41E3A" />
                      <a href={selectedMember.linkedin} target="_blank" rel="noopener noreferrer" style={styles.emailLink}>
                        LinkedIn Profile
                      </a>
                    </div>
                  )}
                </div>
              </div>
              <div style={styles.modalRight}>
                <h3 style={styles.modalBioTitle}>Biography</h3>
                {selectedMember.bio.split('\n\n').map((para, i) => (
                  <p key={i} style={styles.modalBio}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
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
    background: '#f8f9fa',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: 50,
  },
  sectionTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2rem',
    color: '#1a3a6b',
    marginBottom: 15,
  },
  sectionSubtitle: {
    color: '#666',
    fontSize: '1rem',
    maxWidth: 600,
    margin: '0 auto',
    lineHeight: 1.7,
  },
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: 30,
  },
  memberCard: {
    background: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
    border: '1px solid #e0e0e0',
    transition: 'transform 0.3s ease',
  },
  photoContainer: {
    overflow: 'hidden',
    height: 280,
  },
  photo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'top',
  },
  cardContent: {
    padding: '20px',
    borderTop: '3px solid #C41E3A',
  },
  memberName: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.2rem',
    color: '#1a3a6b',
    marginBottom: 5,
  },
  memberTitle: {
    color: '#C41E3A',
    fontSize: '0.9rem',
    fontWeight: '600',
    marginBottom: 8,
  },
  memberSpecialties: {
    color: '#666',
    fontSize: '0.85rem',
    marginBottom: 15,
    lineHeight: 1.5,
  },
  viewProfileBtn: {
    background: '#1a3a6b',
    color: 'white',
    border: 'none',
    padding: '9px 20px',
    borderRadius: 4,
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    width: '100%',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.75)',
    zIndex: 2000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    overflowY: 'auto',
  },
  modal: {
    background: 'white',
    borderRadius: 12,
    maxWidth: 850,
    width: '100%',
    maxHeight: '90vh',
    overflow: 'auto',
    position: 'relative',
  },
  modalClose: {
    position: 'absolute',
    top: 15,
    right: 15,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#666',
    zIndex: 10,
    padding: 5,
  },
  modalContent: {
    display: 'grid',
    gridTemplateColumns: '250px 1fr',
    gap: 0,
  },
  modalLeft: {
    background: '#1a3a6b',
    padding: '40px 25px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  modalPhoto: {
    width: 150,
    height: 150,
    borderRadius: '50%',
    objectFit: 'cover',
    objectPosition: 'top',
    border: '4px solid #C41E3A',
    marginBottom: 10,
  },
  modalName: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.3rem',
    color: 'white',
    textAlign: 'center',
    margin: 0,
  },
  modalTitle: {
    color: '#e8c040',
    fontSize: '0.9rem',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  modalDetail: {
    fontSize: '0.8rem',
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
  },
  modalLabel: {
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
  },
  modalContactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    marginTop: 15,
    width: '100%',
  },
  modalContact: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: '0.8rem',
    color: 'rgba(255,255,255,0.8)',
  },
  emailLink: {
    color: 'rgba(255,255,255,0.8)',
    textDecoration: 'none',
    wordBreak: 'break-all',
  },
  modalRight: {
    padding: '40px 35px',
    overflowY: 'auto',
  },
  modalBioTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '1.4rem',
    color: '#1a3a6b',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottom: '2px solid #C41E3A',
  },
  modalBio: {
    color: '#555',
    lineHeight: 1.8,
    marginBottom: 15,
    fontSize: '0.95rem',
  },
};

export default Team;
