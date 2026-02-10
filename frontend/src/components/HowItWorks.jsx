import React from 'react';
import { Target, Brain, Zap, TrendingUp } from 'lucide-react';
import { howItWorksData } from '../data/mock';
import './HowItWorks.css';

const iconComponents = {
  Target,
  Brain,
  Zap,
  TrendingUp
};

const HowItWorks = () => {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            A simple, proven process that transforms your lead generation
          </p>
        </div>

        <div className="process-grid">
          {howItWorksData.map((step, index) => {
            const IconComponent = iconComponents[step.icon];
            return (
              <div key={step.id} className="process-card">
                <div className="process-number">{step.id}</div>
                <div className="process-icon">
                  <IconComponent size={32} />
                </div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-description">{step.description}</p>
                {index < howItWorksData.length - 1 && (
                  <div className="process-connector"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
