import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { caseStudiesData } from '../data/mock';
import './CaseStudies.css';

const CaseStudies = () => {
  return (
    <section className="case-studies" id="case-studies">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Success Stories</h2>
          <p className="section-subtitle">
            Real results from businesses that transformed with automation
          </p>
        </div>

        <div className="case-studies-grid">
          {caseStudiesData.map((study) => (
            <div key={study.id} className="case-study-card">
              <div className="case-study-image-wrapper">
                <img 
                  src={study.image} 
                  alt={study.client}
                  className="case-study-image"
                />
                <div className="case-study-overlay">
                  <span className="case-study-industry">{study.industry}</span>
                </div>
              </div>

              <div className="case-study-content">
                <h3 className="case-study-client">{study.client}</h3>
                
                <div className="case-study-section">
                  <h4 className="case-study-label">Challenge</h4>
                  <p className="case-study-text">{study.problem}</p>
                </div>

                <div className="case-study-section">
                  <h4 className="case-study-label">Solution</h4>
                  <p className="case-study-text">{study.solution}</p>
                </div>

                <div className="case-study-results">
                  {study.results.map((result, index) => (
                    <div key={index} className="result-item">
                      <div className="result-value">{result.value}</div>
                      <div className="result-metric">{result.metric}</div>
                    </div>
                  ))}
                </div>

                <button className="case-study-link">
                  Read Full Story
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
