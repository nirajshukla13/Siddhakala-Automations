// Mock data for Siddhakala Automations website

export const heroData = {
  headline: "Turn Leads Into Revenue With Smart Automation",
  subheadline: "We build custom CRM systems and automated workflows that capture, qualify, and convert leads while you focus on closing deals.",
  primaryCTA: "Book Free Strategy Call",
  secondaryCTA: "See How It Works",
  stats: [
    { value: "10,000+", label: "Leads Generated" },
    { value: "3.5x", label: "Avg ROI Increase" },
    { value: "40+", label: "Hours Saved Monthly" }
  ]
};

export const howItWorksData = [
  {
    id: 1,
    title: "Capture Leads",
    description: "Integrate with WhatsApp, Meta Ads, Google Ads, and web forms to capture every lead automatically",
    icon: "Target"
  },
  {
    id: 2,
    title: "Qualify Using AI",
    description: "AI analyzes and scores leads based on behavior, engagement, and fit with your ideal customer profile",
    icon: "Brain"
  },
  {
    id: 3,
    title: "Automate Follow-Ups",
    description: "Smart sequences send personalized messages at the right time through email, SMS, and WhatsApp",
    icon: "Zap"
  },
  {
    id: 4,
    title: "Convert & Track",
    description: "Monitor pipeline progress, conversion rates, and revenue in real-time with custom dashboards",
    icon: "TrendingUp"
  }
];

export const servicesData = [
  {
    id: 1,
    title: "AI Lead Generation",
    description: "Automated lead capture and qualification systems that work 24/7",
    benefits: [
      "Multi-channel lead capture",
      "AI-powered lead scoring",
      "Instant lead notifications",
      "Smart lead distribution"
    ],
    icon: "Users"
  },
  {
    id: 2,
    title: "CRM Setup & Automation",
    description: "Custom-built CRM systems tailored to your sales process",
    benefits: [
      "Custom pipeline stages",
      "Automated task creation",
      "Deal tracking & forecasting",
      "Team collaboration tools"
    ],
    icon: "Database"
  },
  {
    id: 3,
    title: "Workflow Automation",
    description: "Eliminate repetitive tasks with intelligent automation",
    benefits: [
      "Email sequence automation",
      "WhatsApp auto-responses",
      "Document generation",
      "Calendar scheduling"
    ],
    icon: "Workflow"
  },
  {
    id: 4,
    title: "Sales Funnel Optimization",
    description: "Data-driven strategies to maximize conversion rates",
    benefits: [
      "Conversion rate analysis",
      "A/B testing setup",
      "Bottleneck identification",
      "Revenue optimization"
    ],
    icon: "BarChart3"
  }
];

export const statsData = [
  { value: 15000, label: "Leads Generated", suffix: "+" },
  { value: 87, label: "Conversion Rate Increase", suffix: "%" },
  { value: 240, label: "Hours Saved Per Month", suffix: "+" },
  { value: 98, label: "Client Retention Rate", suffix: "%" }
];

export const caseStudiesData = [
  {
    id: 1,
    client: "Real Estate Agency",
    industry: "Real Estate",
    problem: "Missing 60% of leads from Facebook ads due to slow manual follow-up",
    solution: "Implemented AI-powered WhatsApp automation with instant lead capture and qualification",
    results: [
      { metric: "Response Time", value: "< 2 min" },
      { metric: "Lead Conversion", value: "+45%" },
      { metric: "Time Saved", value: "30 hrs/week" }
    ],
    image: "https://images.unsplash.com/photo-1576267423048-15c0040fec78?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMHRlYW0lMjBzdWNjZXNzfGVufDB8fHx8MTc3MDY1NDU0OXww&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 2,
    client: "B2B SaaS Startup",
    industry: "Technology",
    problem: "Sales team spending 20+ hours weekly on manual data entry and follow-ups",
    solution: "Built custom CRM with automated lead scoring, email sequences, and pipeline tracking",
    results: [
      { metric: "Sales Cycle", value: "-35%" },
      { metric: "Deal Close Rate", value: "+52%" },
      { metric: "Admin Time", value: "-80%" }
    ],
    image: "https://images.pexels.com/photos/1367274/pexels-photo-1367274.jpeg"
  },
  {
    id: 3,
    client: "Digital Marketing Agency",
    industry: "Marketing",
    problem: "Struggled to manage 500+ client campaigns with scattered tools and data",
    solution: "Integrated multi-platform automation with centralized reporting and client dashboards",
    results: [
      { metric: "Client Capacity", value: "+3x" },
      { metric: "Report Generation", value: "-90%" },
      { metric: "Client Satisfaction", value: "4.9/5" }
    ],
    image: "https://images.unsplash.com/photo-1562564055-71e051d33c19?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBtZWV0aW5nfGVufDB8fHx8MTc3MDY1NDU1Nnww&ixlib=rb-4.1.0&q=85"
  }
];

export const integrationsData = [
  { name: "WhatsApp Business", category: "Messaging", icon: "MessageCircle" },
  { name: "Meta Ads", category: "Advertising", icon: "Facebook" },
  { name: "Google Ads", category: "Advertising", icon: "Globe" },
  { name: "HubSpot", category: "CRM", icon: "Database" },
  { name: "Zapier", category: "Automation", icon: "Zap" },
  { name: "Twilio", category: "SMS", icon: "Smartphone" },
  { name: "Custom APIs", category: "Integration", icon: "Code" },
  { name: "AI Models", category: "Intelligence", icon: "Brain" }
];

export const pricingData = [
  {
    id: 1,
    name: "Starter",
    description: "Perfect for small businesses starting their automation journey",
    features: [
      "Basic lead capture setup",
      "Simple email automation",
      "Up to 500 leads/month",
      "Standard integrations",
      "Email support",
      "1 user account"
    ],
    idealFor: "Startups & Solo Entrepreneurs",
    cta: "Book a Call"
  },
  {
    id: 2,
    name: "Growth",
    description: "For growing teams ready to scale their operations",
    features: [
      "Advanced CRM automation",
      "Multi-channel workflows",
      "Up to 5,000 leads/month",
      "Custom integrations",
      "Priority support",
      "5 user accounts",
      "AI lead scoring",
      "Custom dashboards"
    ],
    idealFor: "Growing Businesses & Agencies",
    cta: "Book a Call",
    popular: true
  },
  {
    id: 3,
    name: "Scale",
    description: "Enterprise-grade automation for ambitious teams",
    features: [
      "Full custom CRM build",
      "Unlimited automation",
      "Unlimited leads",
      "All integrations included",
      "24/7 dedicated support",
      "Unlimited users",
      "Advanced AI features",
      "White-label options",
      "Dedicated account manager"
    ],
    idealFor: "Enterprises & High-Volume Teams",
    cta: "Book a Call"
  }
];

export const whyUsData = [
  {
    title: "Custom-Built Systems",
    description: "No templates. Every solution is designed specifically for your business model and processes."
  },
  {
    title: "Automation-First Mindset",
    description: "We don't just set up tools—we eliminate manual work and optimize for maximum efficiency."
  },
  {
    title: "ROI-Focused Approach",
    description: "Every feature we build is measured against one metric: does it increase your revenue?"
  },
  {
    title: "Hands-On Onboarding",
    description: "We don't just hand you a system. We train your team and ensure smooth adoption."
  }
];

export const footerData = {
  company: {
    name: "Siddhakala Automations",
    tagline: "AI-Powered Lead Generation & CRM Automation",
    description: "We help businesses capture, qualify, and convert more leads with custom automation systems."
  },
  services: [
    { name: "AI Lead Generation", link: "/services" },
    { name: "CRM Automation", link: "/services" },
    { name: "Workflow Automation", link: "/services" },
    { name: "Sales Optimization", link: "/services" }
  ],
  company_links: [
    { name: "About Us", link: "/" },
    { name: "Case Studies", link: "/case-studies" },
    { name: "How It Works", link: "/how-it-works" },
    { name: "Pricing", link: "/pricing" }
  ],
  contact: {
    email: "hello@siddhakala.com",
    phone: "+91 98765 43210",
    address: "Mumbai, India"
  },
  social: [
    { platform: "LinkedIn", icon: "Linkedin", link: "#" },
    { platform: "Twitter", icon: "Twitter", link: "#" },
    { platform: "Instagram", icon: "Instagram", link: "#" }
  ]
};
