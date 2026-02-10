import React from "react";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight, Zap, Database, Users, TrendingUp } from "lucide-react";

function ServicesPage() {
  const serviceDetails = [
    {
      icon: <Users className="w-12 h-12" />,
      title: "Lead Generation Automation",
      description: "Capture and qualify leads from multiple channels automatically",
      features: [
        "WhatsApp Business integration",
        "Facebook & Instagram lead ads",
        "Google Ads conversion tracking",
        "Web form automation",
        "Lead scoring & qualification",
        "Instant notifications"
      ],
      deliverables: ["Custom landing pages", "Multi-channel integration", "Lead dashboard", "30-day support"]
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: "CRM Automation",
      description: "Custom CRM systems tailored to your business workflow",
      features: [
        "Contact management",
        "Deal pipeline tracking",
        "Automated follow-ups",
        "Email & SMS integration",
        "Task automation",
        "Custom reporting"
      ],
      deliverables: ["Custom CRM build", "Data migration", "Team training", "Ongoing optimization"]
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Workflow Automation",
      description: "Streamline business processes and eliminate manual tasks",
      features: [
        "Document automation",
        "Approval workflows",
        "Invoice generation",
        "Payment reminders",
        "Inventory management",
        "Report scheduling"
      ],
      deliverables: ["Workflow analysis", "Custom automation", "Integration setup", "Process documentation"]
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Sales Funnel Optimization",
      description: "Track and optimize every stage of your sales pipeline",
      features: [
        "Funnel analytics",
        "Conversion tracking",
        "A/B testing",
        "Performance dashboards",
        "Revenue forecasting",
        "ROI analysis"
      ],
      deliverables: ["Funnel audit", "Analytics setup", "Custom dashboard", "Monthly reports"]
    }
  ];

  const addons = [
    { name: "Priority Support", description: "24/7 dedicated support with 2-hour response time", icon: <Zap className="w-6 h-6" /> },
    { name: "Custom Integrations", description: "Connect any tool or platform to your automation", icon: <Database className="w-6 h-6" /> },
    { name: "Training & Onboarding", description: "Comprehensive team training and documentation", icon: <Users className="w-6 h-6" /> }
  ];

  return (
    <div>
      <Services />
      <Stats />

      {/* Detailed Service Breakdown */}
      <section style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>What's Included</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Comprehensive solutions for every service</p>
          </div>
          <div className="space-y-16">
            {serviceDetails.map((service, idx) => (
              <div key={idx} className={`grid md:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
                  <div style={{ display: 'inline-flex', padding: '20px', borderRadius: '16px', background: 'var(--accent-bg)', color: 'var(--accent-primary)', marginBottom: '24px' }}>
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>{service.title}</h3>
                  <p className="text-lg mb-6" style={{ color: 'var(--text-secondary)' }}>{service.description}</p>
                  <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                    Get Started
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
                <div className={idx % 2 === 1 ? 'md:order-1' : ''}>
                  <div className="feature-card">
                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Features</h4>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--accent-primary)' }} />
                          <span style={{ color: 'var(--text-secondary)' }}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Deliverables</h4>
                    <ul className="space-y-3">
                      {service.deliverables.map((deliverable, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--accent-primary)' }} />
                          <span style={{ color: 'var(--text-secondary)' }}>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Premium Add-ons</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Enhance your automation with these extras</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {addons.map((addon, idx) => (
              <div key={idx} className="feature-card text-center">
                <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '12px', background: 'var(--accent-bg)', color: 'var(--accent-primary)', marginBottom: '16px' }}>
                  {addon.icon}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{addon.name}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{addon.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
