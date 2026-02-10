import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { footerData } from '../data/mock';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-logo">
              {footerData.company.name}
            </h3>
            <p className="footer-tagline">{footerData.company.tagline}</p>
            <p className="footer-description">{footerData.company.description}</p>
            
            <div className="footer-social">
              <a href={footerData.social[0].link} className="footer-social-link" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={footerData.social[1].link} className="footer-social-link" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href={footerData.social[2].link} className="footer-social-link" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div className="footer-links-section">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              {footerData.services.map((service, index) => (
                <li key={index}>
                  <Link to={service.link} className="footer-link">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-section">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              {footerData.company_links.map((link, index) => (
                <li key={index}>
                  <Link to={link.link} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-section">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-contact">
              <li className="footer-contact-item">
                <Mail size={16} />
                <a href={`mailto:${footerData.contact.email}`} className="footer-link">
                  {footerData.contact.email}
                </a>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} />
                <a href={`tel:${footerData.contact.phone.replace(/\s/g, '')}`} className="footer-link">
                  {footerData.contact.phone}
                </a>
              </li>
              <li className="footer-contact-item">
                <MapPin size={16} />
                <span className="footer-text">{footerData.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} {footerData.company.name}. All rights reserved.
            </p>
            <div className="footer-legal">
              <a href="#privacy" className="footer-legal-link">Privacy Policy</a>
              <span className="footer-divider">•</span>
              <a href="#terms" className="footer-legal-link">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
