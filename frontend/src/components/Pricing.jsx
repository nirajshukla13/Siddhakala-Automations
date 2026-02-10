import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import { pricingData } from '../data/mock';
import './Pricing.css';

const Pricing = () => {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="section-subtitle">
            Custom solutions tailored to your business size and needs
          </p>
        </div>

        <div className="pricing-grid">
          {pricingData.map((plan) => (
            <div 
              key={plan.id} 
              className={`pricing-card ${plan.popular ? 'pricing-card-popular' : ''}`}
            >
              {plan.popular && (
                <div className="pricing-badge">
                  <Sparkles size={14} />
                  Most Popular
                </div>
              )}

              <div className="pricing-header">
                <h3 className="pricing-name">{plan.name}</h3>
                <p className="pricing-description">{plan.description}</p>
              </div>

              <ul className="pricing-features">
                {plan.features.map((feature, index) => (
                  <li key={index} className="pricing-feature-item">
                    <Check size={18} className="feature-check-icon" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pricing-footer">
                <div className="pricing-ideal">
                  <span className="ideal-label">Ideal for:</span>
                  <span className="ideal-text">{plan.idealFor}</span>
                </div>
                <Link to="/contact" className={plan.popular ? 'btn-primary' : 'btn-secondary'}>
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="pricing-note">
          <p>All plans include dedicated onboarding, training, and ongoing support. Custom enterprise solutions available.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
