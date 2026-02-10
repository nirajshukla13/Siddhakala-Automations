import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { heroData } from '../data/mock';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <img 
          src="https://images.unsplash.com/photo-1694903089438-bf28d4697d9a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwxfHxBSSUyMGF1dG9tYXRpb258ZW58MHx8fHwxNzcwNjU0NDc4fDA&ixlib=rb-4.1.0&q=85" 
          alt="AI Technology Background"
          className="hero-bg-image"
        />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Smart Business Automation</span>
          </div>

          <h1 className="hero-headline">
            {heroData.headline}
          </h1>

          <p className="hero-subheadline">
            {heroData.subheadline}
          </p>

          <div className="hero-cta-group">
            <Link to="/contact" className="btn-primary hero-cta">
              {heroData.primaryCTA}
              <ArrowRight size={20} style={{ marginLeft: '8px' }} />
            </Link>
            <Link to="/how-it-works" className="btn-secondary">
              {heroData.secondaryCTA}
            </Link>
          </div>

          <div className="hero-stats">
            {heroData.stats.map((stat, index) => (
              <div key={index} className="hero-stat-item">
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1 animate-float">
            <div className="card-icon">📊</div>
            <div className="card-text">Lead Score: 95%</div>
          </div>
          <div className="floating-card card-2 animate-float" style={{ animationDelay: '0.5s' }}>
            <div className="card-icon">✉️</div>
            <div className="card-text">Auto-Reply Sent</div>
          </div>
          <div className="floating-card card-3 animate-float" style={{ animationDelay: '1s' }}>
            <div className="card-icon">🎯</div>
            <div className="card-text">Conversion +45%</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
