"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

// Placeholder blog posts
const blogPosts = [
  {
    id: "ai-automation-healthcare-2025",
    title: "AI Automation in Healthcare: Top 5 Use Cases for 2025",
    excerpt: "Discover how healthcare providers are using AI to reduce administrative burden, improve patient satisfaction, and increase revenue.",
    category: "Healthcare",
    date: "December 15, 2024",
    readTime: "8 min read",
    author: "Mark Bockrath"
  },
  {
    id: "telecom-automation-roi",
    title: "Calculating Real ROI: Telecom Automation Case Study",
    excerpt: "A deep dive into how one mid-size telecom company achieved 10x faster processing and $2M in annual savings.",
    category: "Case Studies",
    date: "December 10, 2024",
    readTime: "12 min read",
    author: "Mark Bockrath"
  },
  {
    id: "custom-ai-agents-guide",
    title: "The Complete Guide to Building Custom AI Agents",
    excerpt: "Everything you need to know about designing, developing, and deploying AI agents for your business.",
    category: "AI Automation",
    date: "December 5, 2024",
    readTime: "15 min read",
    author: "Mark Bockrath"
  },
  {
    id: "hipaa-compliant-ai",
    title: "HIPAA-Compliant AI: What Healthcare Leaders Need to Know",
    excerpt: "A practical guide to implementing AI solutions while maintaining full HIPAA compliance.",
    category: "Healthcare",
    date: "November 28, 2024",
    readTime: "10 min read",
    author: "Mark Bockrath"
  },
  {
    id: "process-automation-mistakes",
    title: "5 Common Process Automation Mistakes (And How to Avoid Them)",
    excerpt: "Learn from real-world examples of what not to do when implementing business automation.",
    category: "Industry Insights",
    date: "November 20, 2024",
    readTime: "7 min read",
    author: "Mark Bockrath"
  },
  {
    id: "ai-tools-comparison",
    title: "ChatGPT vs Custom AI Agents: Which is Right for Your Business?",
    excerpt: "Understanding when to use off-the-shelf AI tools versus building custom solutions.",
    category: "AI Automation",
    date: "November 15, 2024",
    readTime: "9 min read",
    author: "Mark Bockrath"
  }
];

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "AI Automation", "Healthcare", "Case Studies", "Industry Insights"];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Resources & Insights
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Practical guides, case studies, and industry insights on AI automation
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 bg-gradient-to-r from-secondary to-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-white/90">Get weekly insights on AI automation delivered to your inbox</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Input
                type="email"
                placeholder="your@email.com"
                className="md:w-64 bg-white"
              />
              <Button variant="default" className="bg-primary hover:bg-primary/90">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              type="search"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:w-96"
            />
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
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

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="card-hover flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">{post.readTime}</span>
                  </div>
                  <CardTitle className="text-xl leading-tight mb-2">{post.title}</CardTitle>
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                  <Button variant="outline" className="w-full">
                    Read Article →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No articles found matching your criteria.</p>
              <Button variant="outline" className="mt-4" onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Featured Resources
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-secondary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Free ROI Calculator</CardTitle>
                <CardDescription>
                  Calculate the potential return on investment for AI automation in your business
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/calculator">
                  <Button variant="gradient" className="w-full">
                    Try Calculator →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/5 to-primary/5 border-2 border-accent/20">
              <CardHeader>
                <CardTitle className="text-2xl">AI Readiness Assessment</CardTitle>
                <CardDescription>
                  Schedule a free consultation to assess your organization's AI readiness
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/contact">
                  <Button variant="gradient" className="w-full">
                    Book Assessment →
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
