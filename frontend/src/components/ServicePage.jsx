import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, Check, ChevronDown, ChevronUp,
  Clock, Users, TrendingDown, DollarSign, AlertCircle,
  FileX, BarChart, AlertTriangle, Copy, Eye, MessageSquareX,
  Target, Brain, Zap, MessageCircle, Settings, BarChart3,
  Mail, FileText, Calendar, RefreshCw, Search, FlaskConical, Gauge
} from 'lucide-react';
import './ServicePage.css';

const iconComponents = {
  Clock, Users, TrendingDown, DollarSign, AlertCircle,
  FileX, BarChart, AlertTriangle, Copy, Eye, MessageSquareX,
  Target, Brain, Zap, MessageCircle, Settings, BarChart3,
  Mail, FileText, Calendar, RefreshCw, Search, FlaskConical, Gauge
};

const ServicePage = ({ data }) => {
  const [openFAQ, setOpenFAQ] = React.useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="service-page">
      {/* Hero Section */}
      <section className="service-hero">
        <div className="hero-background">
          <div className="hero-gradient"></div>
        </div>
        
        <div className="container service-hero-container">
          <div className="service-hero-content">
            <div className="service-badge">
              <Sparkles size={14} />
              <span>{data.hero.badge}</span>
            </div>

            <h1 className="service-hero-headline">{data.hero.headline}</h1>
            <p className="service-hero-subheadline">{data.hero.subheadline}</p>

            <div className="service-hero-cta-group">
              <Link to="/contact" className="btn-primary">
                {data.hero.ctaPrimary}
                <ArrowRight size={20} />
              </Link>
              <Link to="/how-it-works" className="btn-secondary">
                {data.hero.ctaSecondary}
              </Link>
            </div>

            <div className="service-hero-stats">
              {data.hero.stats.map((stat, index) => (
                <div key={index} className="service-stat-item">
                  <div className="service-stat-value">{stat.value}</div>
                  <div className="service-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="service-problem">
        <div className="container">
          <div className="service-section-header">
            <h2 className="service-section-title">{data.problem.title}</h2>
            <p className="service-section-subtitle">{data.problem.subtitle}</p>
          </div>

          <div className="problem-grid">
            {data.problem.painPoints.map((point, index) => {
              const IconComponent = iconComponents[point.icon];
              return (
                <div key={index} className="problem-card">
                  <div className="problem-icon">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="problem-title">{point.title}</h3>
                  <p className="problem-description">{point.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="service-solution">
        <div className="container">
          <div className="solution-wrapper">
            <div className="solution-content">
              <h2 className="solution-title">{data.solution.title}</h2>
              <p className="solution-subtitle">{data.solution.subtitle}</p>
              <p className="solution-description">{data.solution.description}</p>

              <ul className="solution-benefits">
                {data.solution.benefits.map((benefit, index) => (
                  <li key={index} className="solution-benefit-item">
                    <Check size={20} className="benefit-check" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="btn-primary solution-cta">
                Get Started
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="solution-visual">
              <img 
                src={data.solution.image} 
                alt={data.title}
                className="solution-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="service-features">
        <div className="container">
          <div className="service-section-header">
            <h2 className="service-section-title">Key Features & Capabilities</h2>
            <p className="service-section-subtitle">Everything you need to succeed</p>
          </div>

          <div className="features-grid">
            {data.features.map((feature, index) => {
              const IconComponent = iconComponents[feature.icon];
              return (
                <div key={index} className="feature-card-detailed">
                  <div className="feature-icon-large">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="feature-title-large">{feature.title}</h3>
                  <p className="feature-description-large">{feature.description}</p>
                  
                  <ul className="feature-benefits-list">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="feature-benefit-item">
                        <Check size={16} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="service-process" id="how-it-works">
        <div className="container">
          <div className="service-section-header">
            <h2 className="service-section-title">{data.process.title}</h2>
          </div>

          <div className="process-timeline">
            {data.process.steps.map((step, index) => (
              <div key={index} className="process-step-detailed">
                <div className="process-step-number">{step.number}</div>
                <div className="process-step-content">
                  <h3 className="process-step-title">{step.title}</h3>
                  <p className="process-step-description">{step.description}</p>
                  <ul className="process-step-details">
                    {step.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>
                {index < data.process.steps.length - 1 && (
                  <div className="process-connector-line"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section className="service-proof">
        <div className="container">
          <div className="service-section-header">
            <h2 className="service-section-title">{data.proof.title}</h2>
          </div>

          <div className="proof-stats-grid">
            {data.proof.stats.map((stat, index) => (
              <div key={index} className="proof-stat-card glass-card">
                <div className="proof-stat-value">{stat.value}</div>
                <div className="proof-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="testimonial-card">
            <div className="testimonial-quote">"{data.proof.testimonial.quote}"</div>
            <div className="testimonial-author">
              <img 
                src={data.proof.testimonial.image} 
                alt={data.proof.testimonial.author}
                className="testimonial-avatar"
              />
              <div className="testimonial-info">
                <div className="testimonial-name">{data.proof.testimonial.author}</div>
                <div className="testimonial-role">
                  {data.proof.testimonial.role}, {data.proof.testimonial.company}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="service-faq">
        <div className="container">
          <div className="service-section-header">
            <h2 className="service-section-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">
            {data.faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openFAQ === index ? 'faq-item-open' : ''}`}
              >
                <button 
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <span>{faq.question}</span>
                  {openFAQ === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {openFAQ === index && (
                  <div className="faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="service-final-cta">
        <div className="container">
          <div className="final-cta-content">
            <h2 className="final-cta-title">{data.finalCTA.title}</h2>
            <p className="final-cta-subtitle">{data.finalCTA.subtitle}</p>
            
            <div className="final-cta-buttons">
              <Link to="/contact" className="btn-primary btn-large">
                {data.finalCTA.ctaPrimary}
                <ArrowRight size={20} />
              </Link>
              <Link to="/pricing" className="btn-secondary btn-large">
                {data.finalCTA.ctaSecondary}
              </Link>
            </div>

            <p className="final-cta-guarantee">{data.finalCTA.guarantee}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
