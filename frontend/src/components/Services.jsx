import React from 'react';
import { Users, Database, Workflow, BarChart3, ArrowRight } from 'lucide-react';
import { servicesData } from '../data/mock';
import './Services.css';

const iconComponents = {
  Users,
  Database,
  Workflow,
  BarChart3
};

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Custom-built automation solutions designed for your business
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service) => {
            const IconComponent = iconComponents[service.icon];
            return (
              <div key={service.id} className="service-card feature-card">
                <div className="service-icon">
                  <IconComponent size={28} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                
                <ul className="service-benefits">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="benefit-item">
                      <span className="benefit-check">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>

                <button className="service-learn-more">
                  Learn More
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
