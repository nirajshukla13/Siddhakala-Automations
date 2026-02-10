import React from "react";
import HowItWorks from "@/components/HowItWorks";
import { Link } from "react-router-dom";
import { Clock, TrendingUp, Users, Zap, CheckCircle2, ArrowRight } from "lucide-react";

function HowItWorksPage() {
  const benefits = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Save 40+ Hours Monthly",
      description: "Automate repetitive tasks and focus on high-value activities that drive revenue."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "3.5x ROI Increase",
      description: "Our clients see an average 3.5x return on investment within the first 6 months."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "10,000+ Leads Generated",
      description: "We've helped businesses capture and qualify over 10,000 quality leads."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-Time Automation",
      description: "Instant lead capture, qualification, and follow-up without manual intervention."
    }
  ];

  const timeline = [
    { phase: "Discovery", duration: "Week 1", tasks: ["Business analysis", "Process mapping", "Integration planning"] },
    { phase: "Development", duration: "Week 2-3", tasks: ["Custom CRM build", "Workflow setup", "Integration implementation"] },
    { phase: "Testing", duration: "Week 4", tasks: ["Quality assurance", "User training", "Performance optimization"] },
    { phase: "Launch", duration: "Week 5", tasks: ["System deployment", "Monitoring setup", "Ongoing support"] }
  ];

  return (
    <div>
      <HowItWorks />

      {/* Benefits Section */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Why Choose Automation?</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Real results from real businesses</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="feature-card text-center">
                <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '12px', background: 'var(--accent-bg)', color: 'var(--accent-primary)', marginBottom: '16px' }}>
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{benefit.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Timeline */}
      <section style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>30-Day Implementation</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>From consultation to full automation in one month</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((item, idx) => (
              <div key={idx} className="feature-card">
                <div style={{ width: '48px', height: '48px', background: 'var(--accent-primary)', color: 'var(--bg-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{item.phase}</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--accent-primary)' }}>{item.duration}</p>
                <ul className="space-y-2">
                  {item.tasks.map((task, taskIdx) => (
                    <li key={taskIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: 'var(--accent-primary)' }} />
                      <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6">
          <div className="feature-card text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Ready to Get Started?</h2>
            <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
              Book a free strategy call to discuss how automation can transform your business.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Book Free Strategy Call
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HowItWorksPage;
