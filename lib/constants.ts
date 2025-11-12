// Brand Colors
export const COLORS = {
  primary: "#0A2463",
  secondary: "#00D9FF",
  accent: "#00F5A0",
  orange: "#FF6B35",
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

// Comprehensive Tools Library - Automations, Agents, GPTs, and Web Apps
export const SAMPLE_TOOLS = [
  // Web Apps
  {
    id: "business-council-v3",
    name: "Business Council v3",
    category: "Multi-Agent Systems",
    description: "Multi-agent AI system with 5 specialized advisors (CEO, CMO, CFO, CTO, COO) providing strategic business guidance",
    industry: ["General", "Enterprise"],
    icon: "Users",
    demoAvailable: true,
    url: "https://business-council-v3-cepezlaui-marks-projects-4cf51a9a.vercel.app/",
  },
  {
    id: "business-calculator",
    name: "MAB AI Business Calculator",
    category: "Analytics",
    description: "Interactive ROI calculator for AI automation investments with detailed cost-benefit analysis",
    industry: ["General", "Enterprise"],
    icon: "Calculator",
    demoAvailable: true,
    url: "https://mab-ai-business-calculator-two.vercel.app/",
  },
  {
    id: "branding-campaign",
    name: "Branding Campaign v2",
    category: "Marketing",
    description: "AI-powered branding campaign generator creating comprehensive marketing strategies",
    industry: ["Marketing", "General"],
    icon: "Sparkles",
    demoAvailable: true,
    url: "https://branding-campaign-v2.vercel.app/",
  },
  // AI Agents
  {
    id: "job-hunter",
    name: "Job Opportunity Daily Hunter & Tracker",
    category: "Automation Agents",
    description: "AI agent that hunts and tracks job opportunities daily with intelligent filtering and notifications",
    industry: ["HR", "Recruitment"],
    icon: "Search",
    demoAvailable: false,
  },
  {
    id: "travel-planner",
    name: "Travel Planner Assistant",
    category: "Automation Agents",
    description: "Intelligent travel planning agent that optimizes itineraries, bookings, and logistics",
    industry: ["Travel", "General"],
    icon: "Plane",
    demoAvailable: false,
  },
  {
    id: "pokesales",
    name: "PokeSales!",
    category: "Sales",
    description: "Gamified sales assistant that boosts team performance through engagement and automation",
    industry: ["Sales", "Telecom"],
    icon: "Trophy",
    demoAvailable: false,
  },
  {
    id: "business-startup",
    name: "Business Startup Assistant 3.1",
    category: "Consulting",
    description: "Comprehensive AI assistant for startup founders covering strategy, finance, and operations",
    industry: ["Startups", "General"],
    icon: "Rocket",
    demoAvailable: false,
  },
  {
    id: "stock-assistant",
    name: "Stock Market Assistant",
    category: "Analytics",
    description: "Real-time stock market analysis and tracking with AI-powered insights",
    industry: ["Finance", "Analytics"],
    icon: "TrendingUp",
    demoAvailable: false,
  },
  {
    id: "amazon-tracker",
    name: "Amazon Purchase Tracker",
    category: "Analytics",
    description: "Track and analyze Amazon purchases with spending insights and recommendations",
    industry: ["E-commerce", "Analytics"],
    icon: "ShoppingCart",
    demoAvailable: false,
  },
  {
    id: "telecom-stack",
    name: "Agent Stack for Telecom Team",
    category: "Telecom",
    description: "Complete agent stack designed for telecom operations, sales, and customer service",
    industry: ["Telecom"],
    icon: "Radio",
    demoAvailable: false,
  },
  // Automations
  {
    id: "ai-driven-leader",
    name: "Framework for the AI Driven Leader",
    category: "Leadership",
    description: "Comprehensive framework and automation suite for AI-powered leadership and decision making",
    industry: ["Leadership", "Enterprise"],
    icon: "Crown",
    demoAvailable: false,
  },
  {
    id: "101-automations",
    name: "101 Automation Ideas",
    category: "Automation Library",
    description: "Curated library of 101 ready-to-implement automation ideas across various business functions",
    industry: ["General"],
    icon: "Lightbulb",
    demoAvailable: false,
  },
  {
    id: "workflow-automation",
    name: "Automating Jobs and Workflows",
    category: "Operations",
    description: "End-to-end workflow automation system for complex business processes",
    industry: ["Operations", "General"],
    icon: "Workflow",
    demoAvailable: false,
  },
  {
    id: "lead-qualification",
    name: "Intelligent Lead Qualification",
    category: "Sales",
    description: "AI-powered lead qualification system that scores and routes leads automatically",
    industry: ["Sales", "Telecom"],
    icon: "Target",
    demoAvailable: false,
  },
  {
    id: "pipeline-hygiene",
    name: "Pipeline Hygiene Automation",
    category: "Sales",
    description: "Automated pipeline cleaning and maintenance to ensure data accuracy and follow-ups",
    industry: ["Sales", "CRM"],
    icon: "CheckCircle",
    demoAvailable: false,
  },
  {
    id: "email-triage",
    name: "Email Triage, Label & Task Manager",
    category: "Productivity",
    description: "Intelligent email management system that triages, labels, and creates tasks automatically",
    industry: ["General", "Productivity"],
    icon: "Mail",
    demoAvailable: false,
  },
  {
    id: "zapier-import",
    name: "Zapier Agent Import",
    category: "Integration",
    description: "Seamless integration tool for importing and managing Zapier agents",
    industry: ["Integration", "General"],
    icon: "Link",
    demoAvailable: false,
  },
  // GPTs
  {
    id: "employee-base",
    name: "Employee Base GPT",
    category: "HR",
    description: "Custom GPT for employee management, onboarding, and HR operations",
    industry: ["HR", "Enterprise"],
    icon: "Users",
    demoAvailable: false,
  },
  {
    id: "web-dev-max",
    name: "Web Dev MAX",
    category: "Development",
    description: "Advanced GPT for web development, coding assistance, and technical problem-solving",
    industry: ["Development", "Tech"],
    icon: "Code",
    demoAvailable: false,
  },
  {
    id: "gem-library",
    name: "GEM Library GPT",
    category: "Knowledge Base",
    description: "Access to the complete GEM library with intelligent search and recommendations",
    industry: ["General"],
    icon: "Library",
    demoAvailable: false,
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
