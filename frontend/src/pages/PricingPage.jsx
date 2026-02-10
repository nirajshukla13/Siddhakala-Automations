import React from "react";
import Pricing from "@/components/Pricing";
import { Check, X, HelpCircle } from "lucide-react";

function PricingPage() {
  const comparisonFeatures = [
    { feature: "Lead Capture Channels", starter: "2", growth: "5", enterprise: "Unlimited" },
    { feature: "Monthly Lead Volume", starter: "500", growth: "2,500", enterprise: "Unlimited" },
    { feature: "CRM Users", starter: "2", growth: "10", enterprise: "Unlimited" },
    { feature: "Workflow Automations", starter: "5", growth: "25", enterprise: "Unlimited" },
    { feature: "Email Support", starter: true, growth: true, enterprise: true },
    { feature: "WhatsApp Integration", starter: false, growth: true, enterprise: true },
    { feature: "Advanced Analytics", starter: false, growth: true, enterprise: true },
    { feature: "Custom Integrations", starter: false, growth: false, enterprise: true },
    { feature: "Dedicated Account Manager", starter: false, growth: false, enterprise: true },
    { feature: "Priority Support (24/7)", starter: false, growth: false, enterprise: true },
    { feature: "Custom Training", starter: false, growth: false, enterprise: true },
    { feature: "SLA Guarantee", starter: false, growth: false, enterprise: true }
  ];

  const faqs = [
    { q: "Can I switch plans later?", a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately." },
    { q: "What happens to my data if I cancel?", a: "Your data is yours. You can export all data before canceling. We retain backups for 30 days." },
    { q: "Do you offer custom packages?", a: "Absolutely! Contact us to discuss custom solutions tailored to your specific needs." },
    { q: "Is there a setup fee?", a: "No setup fees for Starter and Growth plans. Enterprise plans include complimentary onboarding." },
    { q: "What payment methods do you accept?", a: "We accept all major credit cards, bank transfers, and UPI for Indian businesses." },
    { q: "Do you offer discounts for annual billing?", a: "Yes! Save 20% with annual billing on any plan." }
  ];

  return (
    <div>
      <Pricing />

      {/* Comparison Table */}
      <section style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Detailed Comparison</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Compare features across all plans</p>
          </div>
          <div className="feature-card overflow-x-auto">
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-primary)' }}>
                  <th style={{ textAlign: 'left', padding: '16px', color: 'var(--text-primary)' }}>Feature</th>
                  <th style={{ textAlign: 'center', padding: '16px', color: 'var(--text-primary)' }}>Starter</th>
                  <th style={{ textAlign: 'center', padding: '16px', color: 'var(--text-primary)' }}>Growth</th>
                  <th style={{ textAlign: 'center', padding: '16px', color: 'var(--text-primary)' }}>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((item, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>{item.feature}</td>
                    <td style={{ textAlign: 'center', padding: '16px', color: 'var(--text-secondary)' }}>
                      {typeof item.starter === 'boolean' ? (
                        item.starter ? <Check className="w-5 h-5 mx-auto" style={{ color: 'var(--accent-primary)' }} /> : <X className="w-5 h-5 mx-auto" style={{ color: 'var(--text-muted)' }} />
                      ) : item.starter}
                    </td>
                    <td style={{ textAlign: 'center', padding: '16px', color: 'var(--text-secondary)' }}>
                      {typeof item.growth === 'boolean' ? (
                        item.growth ? <Check className="w-5 h-5 mx-auto" style={{ color: 'var(--accent-primary)' }} /> : <X className="w-5 h-5 mx-auto" style={{ color: 'var(--text-muted)' }} />
                      ) : item.growth}
                    </td>
                    <td style={{ textAlign: 'center', padding: '16px', color: 'var(--text-secondary)' }}>
                      {typeof item.enterprise === 'boolean' ? (
                        item.enterprise ? <Check className="w-5 h-5 mx-auto" style={{ color: 'var(--accent-primary)' }} /> : <X className="w-5 h-5 mx-auto" style={{ color: 'var(--text-muted)' }} />
                      ) : item.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Frequently Asked Questions</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Everything you need to know</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="feature-card">
                <div className="flex items-start gap-4">
                  <HelpCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: 'var(--accent-primary)' }} />
                  <div>
                    <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{faq.q}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Money-back Guarantee */}
      <section style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6">
          <div className="feature-card text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>30-Day Money-Back Guarantee</h2>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
              Try our automation risk-free for 30 days. If you're not completely satisfied, we'll refund your payment. No questions asked.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PricingPage;
