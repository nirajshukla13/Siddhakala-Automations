import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - save to localStorage for now
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    submissions.push({
      ...formData,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      message: ''
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2 className="contact-title">Let's Transform Your Business</h2>
            <p className="contact-description">
              Book a free strategy call to discuss how automation can help you capture more leads, save time, and increase revenue.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <h4 className="contact-detail-label">Email</h4>
                <a href="mailto:hello@siddhakala.com" className="contact-detail-value">
                  hello@siddhakala.com
                </a>
              </div>
              <div className="contact-detail-item">
                <h4 className="contact-detail-label">Phone</h4>
                <a href="tel:+919876543210" className="contact-detail-value">
                  +91 98765 43210
                </a>
              </div>
              <div className="contact-detail-item">
                <h4 className="contact-detail-label">Location</h4>
                <p className="contact-detail-value">Mumbai, India</p>
              </div>
            </div>

            <div className="contact-promise">
              <h4 className="promise-title">What to expect:</h4>
              <ul className="promise-list">
                <li>15-minute discovery call</li>
                <li>Custom automation roadmap</li>
                <li>Clear pricing & timeline</li>
                <li>No pressure, just insights</li>
              </ul>
            </div>
          </div>

          <div className="contact-form-wrapper">
            {isSubmitted ? (
              <div className="submission-success">
                <CheckCircle size={64} className="success-icon" />
                <h3 className="success-title">Message Received!</h3>
                <p className="success-message">
                  Thank you for reaching out. We'll get back to you within 24 hours to schedule your strategy call.
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="company" className="form-label">Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Your company"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="+91 12345 67890"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Tell us about your business and automation needs..."
                    required
                  />
                </div>

                <button type="submit" className="btn-primary contact-submit">
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
