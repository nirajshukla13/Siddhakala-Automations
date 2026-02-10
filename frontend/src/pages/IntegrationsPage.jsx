import React from "react";
import Integrations from "@/components/Integrations";
import { Link } from "react-router-dom";
import { Zap, MessageSquare, TrendingUp, CreditCard, BarChart3, CheckCircle2, ArrowRight } from "lucide-react";

function IntegrationsPage() {
  const integrationCategories = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Messaging & Communication",
      integrations: [
        { name: "WhatsApp Business", features: ["Auto-responses", "Bulk messaging", "Chat routing", "Analytics"] },
        { name: "Slack", features: ["Team notifications", "Workflow triggers", "Bot integration", "Channel sync"] },
        { name: "Telegram", features: ["Bot automation", "Group management", "Broadcasting", "API access"] },
        { name: "Email (SMTP/IMAP)", features: ["Template automation", "Tracking", "Scheduling", "Follow-ups"] }
      ]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Advertising & Marketing",
      integrations: [
        { name: "Facebook Ads", features: ["Campaign automation", "Lead sync", "Budget optimization", "ROI tracking"] },
        { name: "Google Ads", features: ["Auto-bidding", "Keyword tracking", "Performance reports", "A/B testing"] },
        { name: "LinkedIn Ads", features: ["B2B targeting", "Lead generation", "Analytics", "Retargeting"] },
        { name: "Instagram", features: ["Post scheduling", "Engagement tracking", "Story automation", "DM responses"] }
      ]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "CRM & Sales",
      integrations: [
        { name: "Salesforce", features: ["Lead sync", "Deal tracking", "Workflow automation", "Custom fields"] },
        { name: "HubSpot", features: ["Contact management", "Email sequences", "Pipeline automation", "Reporting"] },
        { name: "Zoho CRM", features: ["Multi-channel sync", "Sales automation", "Analytics", "Mobile access"] },
        { name: "Pipedrive", features: ["Deal tracking", "Activity automation", "Email integration", "Forecasting"] }
      ]
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Payment & Billing",
      integrations: [
        { name: "Stripe", features: ["Payment processing", "Subscription management", "Invoice automation", "Analytics"] },
        { name: "PayPal", features: ["Checkout integration", "Recurring billing", "Refund automation", "Reports"] },
        { name: "Razorpay", features: ["Indian payments", "QR codes", "Payment links", "Settlement tracking"] },
        { name: "Square", features: ["POS integration", "Online payments", "Inventory sync", "Customer data"] }
      ]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics & Tracking",
      integrations: [
        { name: "Google Analytics", features: ["Traffic tracking", "Goal conversion", "User behavior", "Custom reports"] },
        { name: "Mixpanel", features: ["Event tracking", "User funnels", "Retention analysis", "A/B testing"] },
        { name: "Hotjar", features: ["Heatmaps", "Session recording", "Feedback polls", "Conversion funnels"] },
        { name: "Amplitude", features: ["Product analytics", "User segmentation", "Behavioral cohorts", "Predictions"] }
      ]
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: "Productivity & Collaboration",
      integrations: [
        { name: "Google Workspace", features: ["Gmail sync", "Calendar integration", "Drive storage", "Sheets automation"] },
        { name: "Microsoft 365", features: ["Outlook integration", "Teams sync", "OneDrive storage", "Excel automation"] },
        { name: "Notion", features: ["Database sync", "Doc automation", "Task management", "API access"] },
        { name: "Trello", features: ["Board automation", "Card sync", "Workflow triggers", "Power-ups"] }
      ]
    }
  ];

  return (
    <div>
      <Integrations />

      {/* Detailed Integration Categories */}
      <section id="categories" style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Integration Categories</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Explore our comprehensive integration ecosystem</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {integrationCategories.map((category, idx) => (
              <div key={idx} className="feature-card">
                <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '12px', background: 'var(--accent-bg)', color: 'var(--accent-primary)', marginBottom: '24px' }}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>{category.title}</h3>
                
                <div className="space-y-6">
                  {category.integrations.map((integration, intIdx) => (
                    <div key={intIdx} style={{ borderLeft: '4px solid var(--border-subtle)', paddingLeft: '16px', transition: 'all 0.3s ease' }} className="hover:border-[var(--accent-primary)]">
                      <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>{integration.name}</h4>
                      <ul className="space-y-1">
                        {integration.features.map((feature, fIdx) => (
                          <li key={fIdx} className="text-sm flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                            <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Integration CTA */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Need a Custom Integration?</h2>
            <p className="text-xl mb-8" style={{ color: 'var(--text-secondary)' }}>
              Don't see the tool you need? We build custom integrations tailored to your specific requirements using REST APIs, webhooks, and custom connectors.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="feature-card">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--accent-primary)' }}>48h</div>
                <div style={{ color: 'var(--text-secondary)' }}>Average Setup Time</div>
              </div>
              <div className="feature-card">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--accent-primary)' }}>100+</div>
                <div style={{ color: 'var(--text-secondary)' }}>Custom Integrations Built</div>
              </div>
              <div className="feature-card">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--accent-primary)' }}>99.9%</div>
                <div style={{ color: 'var(--text-secondary)' }}>Uptime Guarantee</div>
              </div>
            </div>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Request Custom Integration
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>How Integration Works</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Simple 3-step process to connect your tools</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-primary)', color: 'var(--bg-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', margin: '0 auto 24px' }}>
                1
              </div>
              <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Select & Authenticate</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Choose the platforms you want to connect and securely authenticate with your credentials. All connections are encrypted end-to-end.
              </p>
            </div>

            <div className="text-center">
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-primary)', color: 'var(--bg-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', margin: '0 auto 24px' }}>
                2
              </div>
              <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Configure Workflows</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Set up automated workflows between your tools. Define triggers, actions, and conditions using our intuitive visual builder.
              </p>
            </div>

            <div className="text-center">
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-primary)', color: 'var(--bg-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', margin: '0 auto 24px' }}>
                3
              </div>
              <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Monitor & Optimize</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Track integration performance in real-time. Get insights, alerts, and recommendations to optimize your automated workflows.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IntegrationsPage;
