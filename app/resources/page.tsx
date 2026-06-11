"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const blogPosts = [
  {
    id: "ai-automation-manufacturing-2026",
    title: "AI Automation in Manufacturing: Reducing Downtime by 40%",
    excerpt: "How mid-size manufacturers are using predictive maintenance, document automation, and AI-powered quality control to cut operational costs.",
    category: "Industry Insights",
    industry: "Manufacturing",
    date: "January 15, 2026",
    readTime: "8 min read",
    author: "Mark Bockrath",
    featured: true,
  },
  {
    id: "healthcare-patient-communication-automation",
    title: "Automating Patient Communication: HIPAA-Compliant AI Solutions",
    excerpt: "How healthcare networks are reducing no-shows by 40% and reclaiming hundreds of staff hours per week with AI communication systems.",
    category: "Case Studies",
    industry: "Healthcare",
    date: "January 10, 2026",
    readTime: "10 min read",
    author: "Mark Bockrath",
    featured: true,
  },
  {
    id: "financial-services-ai-compliance",
    title: "AI in Financial Services: Automating Compliance Without Risk",
    excerpt: "A practical guide to implementing AI for loan processing, fraud detection, and regulatory reporting while maintaining full compliance.",
    category: "Industry Insights",
    industry: "Finance",
    date: "January 5, 2026",
    readTime: "12 min read",
    author: "Mark Bockrath",
    featured: false,
  },
  {
    id: "custom-ai-agents-guide-2026",
    title: "The Complete Guide to Building Custom AI Agents in 2026",
    excerpt: "Everything you need to know about designing, developing, and deploying AI agents — from architecture decisions to measuring ROI.",
    category: "AI Automation",
    industry: "All Industries",
    date: "December 28, 2025",
    readTime: "15 min read",
    author: "Mark Bockrath",
    featured: true,
  },
  {
    id: "retail-inventory-ai-forecasting",
    title: "How AI Is Solving Retail's Inventory Problem",
    excerpt: "Predictive demand forecasting and automated reorder systems are helping retailers reduce stockouts by 30% while cutting carrying costs.",
    category: "Case Studies",
    industry: "Retail",
    date: "December 20, 2025",
    readTime: "9 min read",
    author: "Mark Bockrath",
    featured: false,
  },
  {
    id: "legal-ai-contract-review",
    title: "AI-Powered Contract Review: A Law Firm's Competitive Advantage",
    excerpt: "How professional services firms are using AI to review contracts 90% faster without sacrificing accuracy or increasing liability.",
    category: "Case Studies",
    industry: "Professional Services",
    date: "December 15, 2025",
    readTime: "11 min read",
    author: "Mark Bockrath",
    featured: false,
  },
  {
    id: "telecom-sales-automation-roi",
    title: "Telecom Sales Automation: From 5-Day Quotes to 4 Hours",
    excerpt: "A deep dive into how TelecomX reduced quote-to-cash from days to hours, adding $2.1M in annual revenue impact through AI automation.",
    category: "Case Studies",
    industry: "Telecom",
    date: "December 10, 2025",
    readTime: "12 min read",
    author: "Mark Bockrath",
    featured: false,
  },
  {
    id: "logistics-ai-route-optimization",
    title: "AI Route Optimization: How Logistics Companies Cut Fuel Costs 20%",
    excerpt: "Real-world results from implementing machine learning route optimization, automated dispatch, and predictive maintenance for fleet management.",
    category: "Industry Insights",
    industry: "Logistics",
    date: "December 5, 2025",
    readTime: "8 min read",
    author: "Mark Bockrath",
    featured: false,
  },
  {
    id: "education-ai-personalized-learning",
    title: "AI in Education: Personalizing Learning Without Replacing Teachers",
    excerpt: "How educational institutions are using AI to automate administrative tasks, personalize student pathways, and improve outcomes.",
    category: "Industry Insights",
    industry: "Education",
    date: "November 28, 2025",
    readTime: "9 min read",
    author: "Mark Bockrath",
    featured: false,
  },
  {
    id: "real-estate-ai-lead-qualification",
    title: "Real Estate AI: Automating Lead Qualification and Follow-Up",
    excerpt: "How real estate agencies are using AI to qualify 3x more leads, automate follow-up sequences, and close deals faster.",
    category: "AI Automation",
    industry: "Real Estate",
    date: "November 20, 2025",
    readTime: "7 min read",
    author: "Mark Bockrath",
    featured: false,
  },
  {
    id: "process-automation-mistakes",
    title: "5 Common Process Automation Mistakes (And How to Avoid Them)",
    excerpt: "Learn from real-world examples of automation failures — and the frameworks that ensure your projects deliver measurable ROI.",
    category: "AI Automation",
    industry: "All Industries",
    date: "November 15, 2025",
    readTime: "7 min read",
    author: "Mark Bockrath",
    featured: false,
  },
  {
    id: "ai-tools-custom-vs-offtheshelf",
    title: "Custom AI Agents vs Off-the-Shelf Tools: Which Is Right for You?",
    excerpt: "A framework for deciding when to use ChatGPT, Make.com, and other tools versus investing in custom AI development.",
    category: "AI Automation",
    industry: "All Industries",
    date: "November 10, 2025",
    readTime: "9 min read",
    author: "Mark Bockrath",
    featured: false,
  },
];

const CATEGORIES = ["All", "AI Automation", "Case Studies", "Industry Insights"];

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = blogPosts.filter((p) => p.featured);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setNewsletterStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "resources-page" }),
      });
      if (res.ok) {
        setNewsletterStatus("success");
        setEmail("");
      } else {
        setNewsletterStatus("error");
      }
    } catch {
      setNewsletterStatus("error");
    }
  };

  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              Practical AI Knowledge
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Resources & Insights
            </h1>
            <p className="text-xl text-gray-200">
              Actionable guides, real-world case studies, and industry-specific insights
              on AI automation — from someone who builds these systems daily.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Strip */}
      <section className="py-10 bg-gradient-to-r from-secondary to-accent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white text-center md:text-left">
              <h3 className="text-xl font-bold mb-1">Join The MAB Mindsphere</h3>
              <p className="text-white/90 text-sm">Weekly AI automation insights delivered to 1,000+ business leaders</p>
            </div>
            {newsletterStatus === "success" ? (
              <div className="bg-white/20 text-white px-6 py-3 rounded-lg font-medium">
                Subscribed! Check your inbox.
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 w-full md:w-auto">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="md:w-64 bg-white"
                />
                <Button
                  type="submit"
                  variant="default"
                  className="bg-primary hover:bg-primary/90 whitespace-nowrap"
                  disabled={newsletterStatus === "loading"}
                >
                  {newsletterStatus === "loading" ? "Subscribing..." : "Subscribe Free"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-8">Featured Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="card-hover flex flex-col shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="bg-accent/10 text-accent px-2 py-1 rounded-full text-xs font-medium">
                      {post.industry}
                    </span>
                  </div>
                  <CardTitle className="text-lg leading-tight">{post.title}</CardTitle>
                  <CardDescription className="text-sm">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span>{post.author}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <Button variant="gradient" className="w-full text-sm">
                    Read Article →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b sticky top-20 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              type="search"
              placeholder="Search articles by title, topic, or industry..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:w-96"
            />
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-6">
            {selectedCategory === "All" ? "All Articles" : selectedCategory}
            <span className="text-base font-normal text-gray-500 ml-2">({filteredPosts.length})</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="card-hover flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2 flex-wrap gap-1">
                    <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">{post.readTime}</span>
                  </div>
                  <div className="text-xs text-accent font-medium mb-1">{post.industry}</div>
                  <CardTitle className="text-base leading-snug">{post.title}</CardTitle>
                  <CardDescription className="text-sm line-clamp-2">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                  <Button variant="outline" className="w-full text-sm">
                    Read Article →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600 mb-4">No articles found matching your search.</p>
              <Button
                variant="outline"
                onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Resource CTAs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Free Tools & Assessments</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-secondary/20">
              <CardHeader>
                <CardTitle className="text-xl">ROI Calculator</CardTitle>
                <CardDescription>
                  Estimate your potential savings from AI automation in under 5 minutes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/calculator">
                  <Button variant="gradient" className="w-full">Try Calculator →</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/5 to-primary/5 border-2 border-accent/20">
              <CardHeader>
                <CardTitle className="text-xl">AI Maturity Assessment</CardTitle>
                <CardDescription>
                  Score your organization&apos;s AI readiness and get personalized recommendations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/assessment">
                  <Button variant="gradient" className="w-full">Take Assessment →</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-secondary/5 to-accent/5 border-2 border-secondary/20">
              <CardHeader>
                <CardTitle className="text-xl">GEM Library</CardTitle>
                <CardDescription>
                  Browse 55+ AI tools, automation solutions, and custom agents by industry.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/tools">
                  <Button variant="gradient" className="w-full">Explore Tools →</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
