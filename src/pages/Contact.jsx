import { useState } from 'react';
import '../styles/pages.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState('');

  const contacts = [
    {
      id: 1,
      icon: '🐙',
      name: 'GitHub',
      description: 'Check out my coding projects and open-source contributions',
      displayText: 'github.com/nisarga',
      link: 'https://github.com/nisarga',
      buttonText: 'View GitHub',
    },
    {
      id: 2,
      icon: '💼',
      name: 'LinkedIn',
      description: 'Connect with me professionally and view my experience',
      displayText: 'linkedin.com/in/nisarga',
      link: 'https://linkedin.com/in/nisarga',
      buttonText: 'Connect',
    },
    {
      id: 3,
      icon: '✉️',
      name: 'Email',
      description: 'Send me an email for direct communication',
      displayText: 'nisarga@email.com',
      link: 'mailto:nisarga@email.com',
      buttonText: 'Send Email',
    },
    {
      id: 4,
      icon: '📸',
      name: 'Instagram',
      description: 'Follow me for updates and creative content',
      displayText: 'instagram.com/nisarga',
      link: 'https://instagram.com/nisarga',
      buttonText: 'Follow',
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(''), 3000);
    } else {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
    }
  };

  return (
    <main className="page-container">
      <section className="contact-section">
        <div className="contact-header fade-in">
          <h1>Get In Touch</h1>
          <p className="contact-intro">
            Feel free to connect with me for collaborations, projects, or opportunities.
          </p>
        </div>

        <div className="contact-grid">
          {contacts.map((contact) => (
            <a
              key={contact.id}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card fade-in"
            >
              <div className="contact-card-inner">
                <div className="contact-icon-wrapper">
                  <div className="contact-icon">{contact.icon}</div>
                </div>

                <h3 className="contact-card-title">{contact.name}</h3>
                <div className="contact-divider"></div>

                <p className="contact-description">{contact.description}</p>

                <div className="contact-info-wrapper">
                  <p className="contact-link">{contact.displayText}</p>
                </div>

                <button className="contact-btn">{contact.buttonText}</button>
              </div>
            </a>
          ))}
        </div>

        <div className="contact-form-section fade-in">
          <div className="form-container">
            <h2>Send me a Message</h2>
            <p className="form-intro">
              Have a specific question? Fill out the form below and I'll get back to you soon.
            </p>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-input form-textarea"
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="form-submit-btn">
                Send Message
              </button>

              {formStatus === 'success' && (
                <p className="form-status success">Message sent successfully!</p>
              )}
              {formStatus === 'error' && (
                <p className="form-status error">Please fill in all fields.</p>
              )}
            </form>
          </div>
        </div>

        <div className="contact-footer fade-in">
          <p>Looking forward to connecting with you 🚀</p>
        </div>
      </section>
    </main>
  );
}
