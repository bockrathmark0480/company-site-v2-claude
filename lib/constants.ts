// Brand Colors
export const COLORS = {
  primary: "#0A2463",
  secondary: "#00D9FF",
  accent: "#00F5A0",
  dark: "#0F1419",
  gray: "#64748B",
  lightGray: "#F1F5F9",
} as const;

// Company Info
export const COMPANY = {
  name: "MAB AI Strategies LLC",
  tagline: "Transform Healthcare & Telecom Operations with Enterprise AI Automation",
  founder: "Mark Bockrath",
  email: "contact@mabaistrategies.com",
  phone: "(215) 555-0100", // Placeholder
  location: "Greater Philadelphia Area",
  launchDate: "January 1st, 2025",
} as const;

// Navigation
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/tools", label: "Tools" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
  { href: "/calculator", label: "ROI Calculator" },
] as const;

// Metrics
export const METRICS = {
  revenueImpact: "$12M+",
  aiAgentsBuilt: "40+",
  accountsServed: "5,000+",
  webApps: "10+",
  automationTools: "50+",
} as const;

// Services
export const SERVICES = [
  {
    id: "ai-agents",
    title: "Custom AI Agent Development",
    icon: "Bot",
    shortDescription: "Tailored AI agents for your specific workflows and business processes",
    description: "We build intelligent AI agents customized to your unique business needs, automating complex tasks and decision-making processes.",
    useCases: [
      "Customer service automation",
      "Data processing and analysis",
      "Lead qualification and routing",
      "Document generation and processing",
    ],
    metrics: {
      timeSavings: "60-80%",
      accuracy: "95%+",
    },
    process: [
      "Discovery & Requirements Gathering",
      "Agent Design & Architecture",
      "Development & Training",
      "Testing & Refinement",
      "Deployment & Integration",
      "Ongoing Optimization",
    ],
    timeline: "4-8 weeks",
    pricing: "Custom pricing based on complexity",
  },
  {
    id: "automation",
    title: "Process Automation Systems",
    icon: "Workflow",
    shortDescription: "End-to-end workflow optimization using intelligent automation",
    description: "Transform your manual processes into automated workflows that save time, reduce errors, and scale with your business.",
    useCases: [
      "Quote generation and processing",
      "Escalation management",
      "Automated reporting and analytics",
      "Customer onboarding workflows",
    ],
    metrics: {
      costReduction: "40-70%",
      speedIncrease: "10x faster",
    },
    process: [
      "Process Mapping & Analysis",
      "Automation Design",
      "System Integration",
      "Workflow Implementation",
      "User Training",
      "Performance Monitoring",
    ],
    timeline: "6-12 weeks",
    pricing: "Starts at $25,000",
  },
  {
    id: "consulting",
    title: "AI Strategy Consulting",
    icon: "Lightbulb",
    shortDescription: "Comprehensive roadmap and implementation planning for AI adoption",
    description: "Get expert guidance on your AI journey, from initial assessment to full implementation strategy.",
    useCases: [
      "Technology assessment and vendor selection",
      "AI readiness evaluation",
      "Implementation roadmap development",
      "Change management support",
    ],
    metrics: {
      timeline: "12-18 months",
      clarity: "Clear implementation path",
    },
    process: [
      "Current State Assessment",
      "Opportunity Identification",
      "Technology Evaluation",
      "Roadmap Development",
      "Vendor Selection Support",
      "Implementation Planning",
    ],
    timeline: "2-4 weeks",
    pricing: "Starts at $10,000",
  },
] as const;

// Industries
export const INDUSTRIES = [
  {
    id: "healthcare",
    name: "Healthcare",
    icon: "Heart",
    description: "HIPAA-compliant AI solutions for healthcare providers",
    useCases: [
      "Patient communication automation",
      "Appointment scheduling and reminders",
      "Clinical documentation assistance",
      "Insurance verification automation",
      "Billing and claims processing",
    ],
    benefits: [
      "Improved patient satisfaction",
      "Reduced administrative burden",
      "Enhanced compliance",
      "Cost savings",
    ],
  },
  {
    id: "telecom",
    name: "Telecom",
    icon: "Radio",
    description: "AI-powered solutions for telecommunications companies",
    useCases: [
      "Customer onboarding automation",
      "Network optimization",
      "Sales enablement tools",
      "Customer support automation",
      "Churn prediction and prevention",
    ],
    benefits: [
      "Faster customer acquisition",
      "Improved service quality",
      "Increased revenue",
      "Better customer retention",
    ],
  },
] as const;

// Sample Tools (GEMs) - These would be expanded with real data
export const SAMPLE_TOOLS = [
  {
    id: "roi-calculator",
    name: "AI ROI Calculator",
    category: "Analytics",
    description: "Calculate the potential return on investment for AI automation in your business",
    industry: ["Healthcare", "Telecom", "General"],
    icon: "Calculator",
    demoAvailable: true,
  },
  {
    id: "process-analyzer",
    name: "Process Efficiency Analyzer",
    category: "Operations",
    description: "Identify automation opportunities in your current workflows",
    industry: ["General"],
    icon: "LineChart",
    demoAvailable: false,
  },
  {
    id: "lead-scorer",
    name: "AI Lead Scoring Tool",
    category: "Sales",
    description: "Automatically qualify and prioritize leads using AI",
    industry: ["Telecom", "General"],
    icon: "Target",
    demoAvailable: true,
  },
  {
    id: "doc-generator",
    name: "Smart Document Generator",
    category: "Operations",
    description: "Generate customized documents and reports automatically",
    industry: ["Healthcare", "Telecom"],
    icon: "FileText",
    demoAvailable: false,
  },
  {
    id: "customer-insights",
    name: "Customer Insights Dashboard",
    category: "Analytics",
    description: "AI-powered customer behavior analysis and predictions",
    industry: ["Telecom", "General"],
    icon: "TrendingUp",
    demoAvailable: false,
  },
  {
    id: "email-automation",
    name: "Smart Email Responder",
    category: "Customer Service",
    description: "Automated email responses with natural language understanding",
    industry: ["Healthcare", "Telecom"],
    icon: "Mail",
    demoAvailable: true,
  },
] as const;

// Trust Elements
export const TRUST_BADGES = [
  {
    label: "Former #2 Nationally Ranked Verizon Director",
    icon: "Award",
  },
  {
    label: "40+ Custom AI Agents Built",
    icon: "Bot",
  },
  {
    label: "5,000+ B2B Accounts Served",
    icon: "Users",
  },
  {
    label: "HIPAA Compliant Solutions",
    icon: "Shield",
  },
] as const;

// FAQs
export const FAQS = [
  {
    question: "How long does it take to implement an AI solution?",
    answer: "Implementation timelines vary based on complexity. Simple automations can be deployed in 2-4 weeks, while comprehensive AI agent systems typically take 6-12 weeks. We provide a detailed timeline after the initial assessment.",
  },
  {
    question: "Do I need technical expertise to use your solutions?",
    answer: "No technical expertise is required. We design our solutions to be user-friendly and provide comprehensive training and documentation. Our team handles all technical aspects of development and deployment.",
  },
  {
    question: "How do you ensure HIPAA compliance for healthcare clients?",
    answer: "We follow strict HIPAA guidelines in all healthcare implementations, including data encryption, access controls, audit logging, and secure data handling. All solutions undergo compliance review before deployment.",
  },
  {
    question: "What kind of ROI can I expect?",
    answer: "Most clients see 40-70% cost reduction in automated processes and 60-80% time savings. Typical payback period is 6-12 months. Use our ROI Calculator for a customized estimate based on your specific situation.",
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes, we offer flexible support packages including monitoring, maintenance, updates, and optimization. We can also train your team to manage the solutions independently.",
  },
] as const;

// Testimonials (Placeholders for now)
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    title: "Chief Medical Officer",
    company: "Regional Healthcare Network",
    quote: "The patient communication automation has transformed our practice. We've reduced no-shows by 40% and our staff can focus on patient care instead of phone calls.",
    image: "/testimonials/placeholder-1.jpg",
  },
  {
    id: 2,
    name: "Michael Chen",
    title: "VP of Operations",
    company: "TelecomX Solutions",
    quote: "Mark's AI agents have automated our entire quote-to-cash process. What used to take days now happens in minutes. The ROI was clear within the first quarter.",
    image: "/testimonials/placeholder-2.jpg",
  },
  {
    id: 3,
    name: "Jennifer Martinez",
    title: "Director of Customer Experience",
    company: "MediCare Plus",
    quote: "Working with MAB AI Strategies was seamless. They understood our HIPAA requirements and delivered a solution that exceeded our expectations.",
    image: "/testimonials/placeholder-3.jpg",
  },
] as const;
