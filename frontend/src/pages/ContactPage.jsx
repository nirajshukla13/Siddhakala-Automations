import React from "react";
import Contact from "@/components/Contact";
import { MessageCircle, Mail, Phone, Calendar, MapPin, Clock, CheckCircle2 } from "lucide-react";

function ContactPage() {
  const contactMethods = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "WhatsApp",
      value: "+91 98765 43210",
      link: "https://wa.me/919876543210",
      description: "Fastest response time",
      availability: "24/7 Available"
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email",
      value: "hello@siddhikala.com",
      link: "mailto:hello@siddhikala.com",
      description: "For detailed inquiries",
      availability: "Response within 2 hours"
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Phone",
      value: "+91 98765 43210",
      link: "tel:+919876543210",
      description: "Direct consultation",
      availability: "Mon-Sat, 9 AM - 7 PM IST"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Book Meeting",
      value: "Schedule a Call",
      link: "#contact",
      description: "Free strategy session",
      availability: "Choose your time slot"
    }
  ];

  const offices = [
    {
      city: "Mumbai",
      address: "Bandra Kurla Complex, Mumbai 400051",
      hours: "Mon-Sat: 9 AM - 7 PM"
    },
    {
      city: "Bangalore",
      address: "Koramangala, Bangalore 560095",
      hours: "Mon-Sat: 9 AM - 7 PM"
    },
    {
      city: "Delhi",
      address: "Connaught Place, New Delhi 110001",
      hours: "Mon-Sat: 9 AM - 7 PM"
    }
  ];

  return (
    <div>
      {/* Contact Methods */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Choose Your Preferred Way</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>We're here to help you succeed</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactMethods.map((method, idx) => (
              <a key={idx} href={method.link} className="feature-card text-center" style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '12px', background: 'var(--accent-bg)', color: 'var(--accent-primary)', marginBottom: '16px' }}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{method.title}</h3>
                <p className="text-lg mb-2" style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>{method.value}</p>
                <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>{method.description}</p>
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{method.availability}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Contact />

      {/* Office Locations */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Our Offices</h2>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Visit us at any of our locations</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, idx) => (
              <div key={idx} className="feature-card">
                <MapPin className="w-8 h-8 mb-4" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{office.city}</h3>
                <p className="mb-3" style={{ color: 'var(--text-secondary)' }}>{office.address}</p>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{office.hours}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6">
          <div className="feature-card text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>Why Choose Us?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Fast Response</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Average 2-hour response time</p>
              </div>
              <div>
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Expert Team</h3>
                <p style={{ color: 'var(--text-secondary)' }}>5+ years in automation</p>
              </div>
              <div>
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--accent-primary)' }} />
                <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Proven Results</h3>
                <p style={{ color: 'var(--text-secondary)' }}>50+ successful projects</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
