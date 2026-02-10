import React, { useState } from "react";
import CaseStudies from "@/components/CaseStudies";
import { Star, Quote, TrendingUp, Users, DollarSign } from "lucide-react";

function CaseStudiesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState('all');

  const industries = ['all', 'E-commerce', 'Real Estate', 'SaaS', 'Consulting'];

  const detailedCases = [
    {
      industry: 'E-commerce',
      company: 'Fashion Retailer',
      challenge: 'Managing 500+ daily leads from multiple ad platforms manually',
      solution: 'Custom CRM with WhatsApp automation and lead scoring',
      results: [
        { metric: 'Lead Response Time', value: '15min → 30sec' },
        { metric: 'Conversion Rate', value: '+156%' },
        { metric: 'Revenue Increase', value: '₹2.8Cr/year' },
        { metric: 'Time Saved', value: '60 hours/week' }
      ],
      timeline: '4 weeks implementation',
      testimonial: 'The automation transformed our business completely. We now handle 3x more leads with the same team.'
    },
    {
      industry: 'Real Estate',
      company: 'Property Developer',
      challenge: 'Lost leads due to slow follow-ups and poor tracking',
      solution: 'Automated lead capture from ads, instant WhatsApp responses, CRM pipeline',
      results: [
        { metric: 'Lead Qualification', value: '3 days → 2 hours' },
        { metric: 'Site Visits', value: '+240%' },
        { metric: 'Bookings', value: '+180%' },
        { metric: 'ROI', value: '4.2x' }
      ],
      timeline: '3 weeks implementation',
      testimonial: 'We closed 18 deals in the first 2 months after implementation. Best investment we made.'
    },
    {
      industry: 'SaaS',
      company: 'Tech Startup',
      challenge: 'Manual demo booking and trial follow-up process',
      solution: 'Calendar automation, trial tracking, automated onboarding sequences',
      results: [
        { metric: 'Demo Bookings', value: '+320%' },
        { metric: 'Trial-to-Paid', value: '12% → 34%' },
        { metric: 'Churn Reduction', value: '-45%' },
        { metric: 'MRR Growth', value: '+₹12L/month' }
      ],
      timeline: '5 weeks implementation',
      testimonial: 'The onboarding automation alone paid for itself in the first month. Incredible results.'
    }
  ];

  const testimonials = [
    { name: 'Rajesh Kumar', role: 'CEO, E-commerce Co', rating: 5, text: 'Increased our lead conversion by 3x in just 2 months. The team is outstanding!' },
    { name: 'Priya Sharma', role: 'Marketing Head, Real Estate', rating: 5, text: 'Best ROI we\'ve seen from any marketing investment. Highly recommend!' },
    { name: 'Amit Patel', role: 'Founder, SaaS Startup', rating: 5, text: 'The automation handles everything seamlessly. Our sales team can focus on closing deals.' }
  ];

  const filteredCases = selectedIndustry === 'all' ? detailedCases : detailedCases.filter(c => c.industry === selectedIndustry);

  return (
    <div>
      <CaseStudies />

      {/* Industry Filter */}
      <section style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Detailed Case Studies</h2>
            <p className="text-xl mb-8" style={{ color: 'var(--text-secondary)' }}>Filter by industry</p>
            <div className="flex flex-wrap justify-center gap-4">
              {industries.map(industry => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={selectedIndustry === industry ? 'btn-primary' : 'btn-secondary'}
                >
                  {industry === 'all' ? 'All Industries' : industry}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            {filteredCases.map((caseStudy, idx) => (
              <div key={idx} className="feature-card">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2">
                    <div style={{ display: 'inline-block', padding: '8px 16px', borderRadius: '8px', background: 'var(--accent-bg)', color: 'var(--accent-primary)', fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>
                      {caseStudy.industry}
                    </div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>{caseStudy.company}</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold mb-2" style={{ color: 'var(--accent-primary)' }}>Challenge</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>{caseStudy.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2" style={{ color: 'var(--accent-primary)' }}>Solution</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>{caseStudy.solution}</p>
                      </div>
                      <div>
                        <h4 className="font-bold mb-2" style={{ color: 'var(--accent-primary)' }}>Timeline</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>{caseStudy.timeline}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Results</h4>
                    <div className="space-y-4">
                      {caseStudy.results.map((result, rIdx) => (
                        <div key={rIdx} style={{ padding: '16px', borderRadius: '8px', background: 'var(--bg-tertiary)' }}>
                          <div className="text-2xl font-bold mb-1" style={{ color: 'var(--accent-primary)' }}>{result.value}</div>
                          <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{result.metric}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: '24px', padding: '20px', borderRadius: '12px', background: 'var(--bg-tertiary)', borderLeft: '4px solid var(--accent-primary)' }}>
                  <Quote className="w-6 h-6 mb-3" style={{ color: 'var(--accent-primary)' }} />
                  <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>"{caseStudy.testimonial}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Client Testimonials</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>What our clients say about us</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="feature-card">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5" style={{ fill: 'var(--accent-primary)', color: 'var(--accent-primary)' }} />
                  ))}
                </div>
                <p className="mb-6" style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>"{testimonial.text}"</p>
                <div>
                  <div className="font-bold" style={{ color: 'var(--text-primary)' }}>{testimonial.name}</div>
                  <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CaseStudiesPage;
