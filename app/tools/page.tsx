"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SAMPLE_TOOLS, METRICS } from "@/lib/constants";

export default function ToolsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Multi-Agent Systems", "Automation Agents", "Sales", "Analytics", "Operations", "Marketing", "Productivity", "Leadership", "HR", "Development", "Integration"];

  const filteredTools = SAMPLE_TOOLS.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              AI Tools & Solutions Library
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Explore our collection of {METRICS.automationTools} custom AI tools, agents, and automation solutions
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              type="search"
              placeholder="Search tools..."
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

      {/* Tools Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <Card key={tool.id} className="card-hover">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-xl flex items-center justify-center">
                      <span className="text-3xl">
                        {tool.icon === "Users" && "👥"}
                        {tool.icon === "Calculator" && "🧮"}
                        {tool.icon === "Sparkles" && "✨"}
                        {tool.icon === "Search" && "🔍"}
                        {tool.icon === "Plane" && "✈️"}
                        {tool.icon === "Trophy" && "🏆"}
                        {tool.icon === "Rocket" && "🚀"}
                        {tool.icon === "TrendingUp" && "📊"}
                        {tool.icon === "ShoppingCart" && "🛒"}
                        {tool.icon === "Radio" && "📡"}
                        {tool.icon === "Crown" && "👑"}
                        {tool.icon === "Lightbulb" && "💡"}
                        {tool.icon === "Workflow" && "⚙️"}
                        {tool.icon === "Target" && "🎯"}
                        {tool.icon === "CheckCircle" && "✓"}
                        {tool.icon === "Mail" && "✉️"}
                        {tool.icon === "Link" && "🔗"}
                        {tool.icon === "Code" && "💻"}
                        {tool.icon === "Library" && "📚"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      {tool.demoAvailable && (
                        <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-medium">
                          Demo Available
                        </span>
                      )}
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {tool.category}
                      </span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{tool.name}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {tool.industry.map((ind) => (
                        <span key={ind} className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                          {ind}
                        </span>
                      ))}
                    </div>
                    <Link href={tool.demoAvailable ? `/tools#${tool.id}` : "/contact"}>
                      <Button variant="secondary" className="w-full">
                        {tool.demoAvailable ? "Try Demo →" : "Request Access →"}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No tools found matching your criteria.</p>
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

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            We build tailored AI tools and automation solutions for your specific business needs
          </p>
          <Link href="/contact">
            <Button size="lg" variant="gradient">
              Discuss Your Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
