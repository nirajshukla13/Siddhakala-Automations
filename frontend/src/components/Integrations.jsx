import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Facebook, Globe, Database, Zap, Smartphone, Code, Brain } from 'lucide-react';
import { integrationsData } from '../data/mock';
import './Integrations.css';

const iconComponents = {
  MessageCircle,
  Facebook,
  Globe,
  Database,
  Zap,
  Smartphone,
  Code,
  Brain
};

const Integrations = () => {
  return (
    <section className="integrations">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Seamless Integrations</h2>
          <p className="section-subtitle">
            Connect with your favorite tools and platforms
          </p>
        </div>

        <div className="integrations-grid">
          {integrationsData.map((integration, index) => {
            const IconComponent = iconComponents[integration.icon];
            return (
              <div key={index} className="integration-card glass-card">
                <div className="integration-icon">
                  <IconComponent size={32} />
                </div>
                <h4 className="integration-name">{integration.name}</h4>
                <span className="integration-category">{integration.category}</span>
              </div>
            );
          })}
        </div>

        <div className="integrations-cta">
          <p className="integrations-cta-text">
            Don't see your tool? We build custom integrations for any platform.
          </p>
          <Link to="/contact" className="btn-primary">
            Request Custom Integration
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
