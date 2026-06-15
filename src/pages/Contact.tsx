import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'employer',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Page Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>Contact Us</h1>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.breadcrumbLink}>Home</Link> » Contact Us
        </div>
      </div>

      {/* Contact Section */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.grid}>
            {/* Contact Form */}
            <div>
              <h2 style={styles.sectionTitle}>Get In Touch</h2>
              <p style={styles.intro}>
                Whether you're an employer looking to hire or a candidate seeking your next opportunity, we'd love to hear from you.
              </p>
              {submitted ? (
                <div style={styles.successBox}>
                  <h3 style={{ color: '#1a3a6b', marginBottom: 10, fontFamily: 'Playfair Display, serif' }}>Thank You!</h3>
                  <p>Your message has been received. A member of our team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={styles.form}>
                  <div style={styles.radioGroup}>
                    <label style={styles.radioLabel}>
                      <input type="radio" name="type" value="employer" checked={formData.type === 'employer'} onChange={handleChange} />
                      <span style={{ marginLeft: 6 }}>I'm an Employer</span>
                    </label>
                    <label style={styles.radioLabel}>
                      <input type="radio" name="type" value="candidate" checked={formData.type === 'candidate'} onChange={handleChange} />
                      <span style={{ marginLeft: 6 }}>I'm a Candidate</span>
                    </label>
                  </div>
                  <div style={styles.formRow}>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        style={styles.input}
                        placeholder="Your full name"
                      />
                    </div>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        style={styles.input}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div style={styles.formRow}>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        style={styles.input}
                        placeholder="(xxx) xxx-xxxx"
                      />
                    </div>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        style={styles.input}
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Message *</label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      style={styles.textarea}
                      placeholder="Tell us about your staffing needs or your background..."
                      rows={5}
                    />
                  </div>
                  <button type="submit" style={styles.submitBtn}>Send Message</button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80"
                alt="Office"
                style={styles.contactImage}
              />
              <div style={{ height: 20 }} />
              <div style={styles.infoGrid}>
                <div style={styles.infoCard}>
                  <MapPin size={22} color="#C41E3A" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={styles.infoTitle}>Our Location</div>
                    <div style={styles.infoText}>9900 W. 109th St. Suite 250</div>
                    <div style={styles.infoText}>Overland Park, KS 66210</div>
                  </div>
                </div>
                <div style={styles.infoCard}>
                  <Phone size={22} color="#C41E3A" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={styles.infoTitle}>Phone</div>
                    <a href="tel:9133122300" style={styles.infoLink}>913-312-2300</a>
                  </div>
                </div>
                <div style={styles.infoCard}>
                  <Mail size={22} color="#C41E3A" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={styles.infoTitle}>Email</div>
                    <a href="mailto:info@synergystaffingkc.com" style={styles.infoLink}>
                      info@synergystaffingkc.com
                    </a>
                  </div>
                </div>
                <div style={styles.infoCard}>
                  <Clock size={22} color="#C41E3A" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={styles.infoTitle}>Office Hours</div>
                    <div style={styles.infoText}>Monday – Friday: 8:00 AM – 5:00 PM</div>
                  </div>
                </div>
              </div>
            </div>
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
    gridTemplateColumns: '1fr 1fr',
    gap: 60,
    alignItems: 'start',
  },
  sectionTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '2rem',
    color: '#1a3a6b',
    marginBottom: 15,
  },
  intro: {
    color: '#666',
    lineHeight: 1.7,
    marginBottom: 25,
    fontSize: '1rem',
  },
  successBox: {
    background: '#f0f7f0',
    border: '1px solid #c3e6c3',
    borderRadius: 8,
    padding: 30,
    color: '#555',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
  },
  radioGroup: {
    display: 'flex',
    gap: 20,
    marginBottom: 5,
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: '0.95rem',
    color: '#444',
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 18,
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  label: {
    fontWeight: '500',
    color: '#444',
    fontSize: '0.9rem',
  },
  input: {
    padding: '11px 14px',
    border: '1px solid #ddd',
    borderRadius: 4,
    fontSize: '0.95rem',
    outline: 'none',
    color: '#333',
  },
  textarea: {
    padding: '11px 14px',
    border: '1px solid #ddd',
    borderRadius: 4,
    fontSize: '0.95rem',
    outline: 'none',
    resize: 'vertical',
    color: '#333',
    fontFamily: 'Inter, sans-serif',
  },
  submitBtn: {
    background: '#C41E3A',
    color: 'white',
    border: 'none',
    padding: '13px 30px',
    borderRadius: 4,
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    alignSelf: 'flex-start',
  },
  contactImage: {
    width: '100%',
    height: 220,
    objectFit: 'cover',
    borderRadius: 8,
  },
  infoGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  infoCard: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 15,
    padding: '18px 20px',
    background: '#f8f9fa',
    borderRadius: 8,
    border: '1px solid #e0e0e0',
  },
  infoTitle: {
    fontWeight: '600',
    color: '#1a3a6b',
    marginBottom: 3,
    fontSize: '0.95rem',
  },
  infoText: {
    color: '#666',
    fontSize: '0.9rem',
    lineHeight: 1.5,
  },
  infoLink: {
    color: '#C41E3A',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
};

export default Contact;
