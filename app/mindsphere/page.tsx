"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NEWSLETTER_CATEGORIES, INDUSTRIES } from "@/lib/constants";
import { motion } from "framer-motion";

// Sample newsletter editions (would come from database in production)
const SAMPLE_EDITIONS = [
  {
    id: "1",
    title: "The AI Revolution in Sales Operations",
    slug: "ai-revolution-sales-operations",
    excerpt: "How leading organizations are using AI agents to transform their sales processes and achieve 20-35% conversion improvements.",
    category: "automation-strategies",
    publishedAt: "2024-11-15",
    readTime: "8 min read",
    featured: true,
  },
  {
    id: "2",
    title: "2025 AI Trends: What Business Leaders Need to Know",
    slug: "2025-ai-trends-business-leaders",
    excerpt: "Our predictions for the AI landscape in 2025 and how to position your organization for success.",
    category: "ai-trends",
    publishedAt: "2024-11-01",
    readTime: "12 min read",
    featured: true,
  },
  {
    id: "3",
    title: "Case Study: 280 Hours Weekly Saved with Document Automation",
    slug: "case-study-document-automation",
    excerpt: "How a mid-market manufacturing company transformed their document processing with AI.",
    category: "roi-case-studies",
    publishedAt: "2024-10-15",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: "4",
    title: "GEM Spotlight: The Business Council Multi-Agent System",
    slug: "gem-spotlight-business-council",
    excerpt: "Deep dive into our flagship multi-agent AI system that provides C-suite level strategic guidance.",
    category: "tool-spotlights",
    publishedAt: "2024-10-01",
    readTime: "10 min read",
    featured: false,
  },
  {
    id: "5",
    title: "What Your Competitors Are Doing with AI (Q4 2024)",
    slug: "competitors-ai-q4-2024",
    excerpt: "Competitive intelligence report on AI adoption across industries - who's leading and who's falling behind.",
    category: "competitive-intelligence",
    publishedAt: "2024-09-15",
    readTime: "15 min read",
    featured: true,
  },
  {
    id: "6",
    title: "Healthcare AI: Compliance-First Automation Strategies",
    slug: "healthcare-ai-compliance-automation",
    excerpt: "How to implement AI automation in healthcare while maintaining HIPAA compliance and patient trust.",
    category: "industry-insights",
    publishedAt: "2024-09-01",
    readTime: "9 min read",
    featured: false,
  },
];

const TOPICS = [
  { id: "ai-trends", label: "AI Industry Trends", icon: "📈" },
  { id: "automation-strategies", label: "Automation Strategies", icon: "⚙️" },
  { id: "competitive-intelligence", label: "Competitive Intelligence", icon: "🔍" },
  { id: "roi-case-studies", label: "ROI Case Studies", icon: "💰" },
  { id: "tool-spotlights", label: "Tool Spotlights", icon: "🔧" },
  { id: "industry-insights", label: "Industry Insights", icon: "🏢" },
];

export default function MindspherePagee() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [industry, setIndustry] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleTopicToggle = (topicId: string) => {
    setSelectedTopics(
      selectedTopics.includes(topicId)
        ? selectedTopics.filter((t) => t !== topicId)
        : [...selectedTopics, topicId]
    );
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          industry,
          interests: selectedTopics,
          source: "mindsphere-page",
        }),
      });

      if (response.ok) {
        setIsSubscribed(true);
      }
    } catch (error) {
      console.error("Subscription error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredEditions = selectedCategory === "all"
    ? SAMPLE_EDITIONS
    : SAMPLE_EDITIONS.filter((e) => e.category === selectedCategory);

  const featuredEditions = SAMPLE_EDITIONS.filter((e) => e.featured);

  const getCategoryLabel = (categoryId: string) => {
    return NEWSLETTER_CATEGORIES.find((c) => c.value === categoryId)?.label || categoryId;
  };

  return (
    <div className="flex flex-col pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary/20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-secondary rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              Newsletter & Insights Hub
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              The MAB Mindsphere
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              AI insights for business leaders. Weekly strategies, case studies, and competitive intelligence
              to help you stay ahead in the AI automation landscape.
            </p>

            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-lg">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60 h-12"
                />
                <Button type="submit" variant="secondary" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Subscribing..." : "Subscribe Free"}
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-accent/20 border border-accent/30 rounded-lg p-4 max-w-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/30 flex items-center justify-center">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <p className="font-semibold">You're subscribed!</p>
                    <p className="text-sm text-gray-200">Check your inbox for a welcome email.</p>
                  </div>
                </div>
              </motion.div>
            )}

            <p className="text-sm text-gray-300 mt-4">
              Join 2,500+ business leaders. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* What You'll Get */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">What You'll Get</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Curated insights delivered to your inbox every week
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOPICS.map((topic) => (
              <Card key={topic.id} className="card-hover">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">{topic.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{topic.label}</h3>
                  <p className="text-gray-600 text-sm">
                    {topic.id === "ai-trends" && "Stay ahead with the latest AI developments and their business implications."}
                    {topic.id === "automation-strategies" && "Practical tactics you can implement to automate your workflows."}
                    {topic.id === "competitive-intelligence" && "Know what your competitors are doing with AI automation."}
                    {topic.id === "roi-case-studies" && "Real results from real implementations across industries."}
                    {topic.id === "tool-spotlights" && "Deep dives into tools from our GEM Library."}
                    {topic.id === "industry-insights" && "Sector-specific AI strategies and success stories."}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2">Featured Insights</h2>
              <p className="text-gray-600">Popular articles from The MAB Mindsphere</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {featuredEditions.map((edition, index) => (
              <Card key={edition.id} className={`card-hover ${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-secondary/10 text-secondary text-xs px-2 py-1 rounded-full">
                      {getCategoryLabel(edition.category)}
                    </span>
                    <span className="text-gray-400 text-xs">{edition.readTime}</span>
                  </div>
                  <CardTitle className={index === 0 ? "text-2xl" : "text-lg"}>{edition.title}</CardTitle>
                  <CardDescription className={index === 0 ? "text-base" : ""}>{edition.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {new Date(edition.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <Button variant="ghost" size="sm" className="text-secondary">
                      Read More →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Archive */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <h2 className="text-3xl font-bold text-primary">Archive</h2>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
              >
                All
              </Button>
              {NEWSLETTER_CATEGORIES.map((cat) => (
                <Button
                  key={cat.value}
                  variant={selectedCategory === cat.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.value)}
                >
                  {cat.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredEditions.map((edition) => (
              <Card key={edition.id} className="card-hover">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {getCategoryLabel(edition.category)}
                    </span>
                    <span className="text-gray-400 text-xs">{edition.readTime}</span>
                  </div>
                  <CardTitle className="text-lg">{edition.title}</CardTitle>
                  <CardDescription>{edition.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {new Date(edition.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <Button variant="ghost" size="sm" className="text-secondary">
                      Read →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      {!isSubscribed && (
        <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-4">Join The MAB Mindsphere</h2>
                  <p className="text-gray-200 max-w-2xl mx-auto">
                    Get weekly AI insights, automation strategies, and exclusive case studies delivered to your inbox.
                  </p>
                </div>

                <form onSubmit={handleSubscribe} className="max-w-xl mx-auto space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sub-email" className="text-white">Email *</Label>
                      <Input
                        id="sub-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sub-name" className="text-white">Name</Label>
                      <Input
                        id="sub-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Smith"
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">Topics of Interest</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {TOPICS.map((topic) => (
                        <label
                          key={topic.id}
                          className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-all ${
                            selectedTopics.includes(topic.id)
                              ? "border-accent bg-accent/20"
                              : "border-white/20 hover:bg-white/5"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selectedTopics.includes(topic.id)}
                            onChange={() => handleTopicToggle(topic.id)}
                            className="sr-only"
                          />
                          <span className="text-sm">{topic.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sub-industry" className="text-white">Industry</Label>
                    <select
                      id="sub-industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="flex h-12 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <option value="" className="text-gray-900">Select your industry...</option>
                      {INDUSTRIES.map((ind) => (
                        <option key={ind.id} value={ind.id} className="text-gray-900">{ind.name}</option>
                      ))}
                    </select>
                  </div>

                  <Button
                    type="submit"
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Subscribing..." : "Subscribe to The MAB Mindsphere"}
                  </Button>

                  <p className="text-center text-sm text-gray-300">
                    No spam, ever. Unsubscribe with one click.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      )}
    </div>
  );
}
