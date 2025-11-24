"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WebAppCard } from "@/components/ui/web-app-card";
import { Counter } from "@/components/ui/counter";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { SERVICES, SAMPLE_TOOLS, INDUSTRIES, METRICS, TESTIMONIALS } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        {/* Animated Background */}
        <AnimatedBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-fade-in">
              Transform Your Business
              <br />
              <span className="bg-gradient-to-r from-secondary via-accent to-orange bg-clip-text text-transparent">
                with AI-Powered Automation
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Custom AI agents, intelligent workflows, and automation systems that deliver
              measurable ROI for organizations in any industry - backed by {METRICS.revenueImpact} in proven revenue impact
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/contact">
                <Button size="xl" variant="gradient" className="shadow-2xl">
                  Schedule Free Assessment
                </Button>
              </Link>
              <Link href="/tools">
                <Button size="xl" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary">
                  Explore Our Tools
                </Button>
              </Link>
            </div>

            {/* Trust Bar */}
            <div className="pt-12 border-t border-white/20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white/90">
                <div className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
                  <span className="text-orange text-3xl">⭐</span>
                  <span className="text-sm text-center font-medium">Former #2 Nationally Ranked Verizon Director</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
                  <span className="text-secondary text-3xl">🤖</span>
                  <span className="text-sm text-center font-medium">{METRICS.aiAgentsBuilt} Custom AI Agents Built</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
                  <span className="text-accent text-3xl">👥</span>
                  <span className="text-sm text-center font-medium">{METRICS.accountsServed} B2B Accounts Served</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-white/60" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Sound Familiar?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Common challenges we solve for organizations across all industries
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-hover border-t-4 border-t-secondary">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">⏰</span>
                </div>
                <CardTitle>Drowning in repetitive manual tasks?</CardTitle>
                <CardDescription>
                  Your team spends hours on data entry, document processing, and routine communications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-accent font-semibold mb-2">→ Intelligent Automation Solutions</div>
                <p className="text-sm text-gray-600">
                  Automate 60-80% of manual tasks with custom AI agents that work 24/7
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover border-t-4 border-t-accent">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <CardTitle>Missing growth opportunities in your data?</CardTitle>
                <CardDescription>
                  Valuable insights are buried in spreadsheets and disconnected systems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-accent font-semibold mb-2">→ AI-Powered Insights</div>
                <p className="text-sm text-gray-600">
                  Turn your data into actionable intelligence with predictive analytics
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover border-t-4 border-t-primary">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <CardTitle>Competitors moving faster with AI?</CardTitle>
                <CardDescription>
                  You know AI is the future, but don't know where to start or how to implement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-accent font-semibold mb-2">→ Rapid Implementation</div>
                <p className="text-sm text-gray-600">
                  Get AI solutions deployed in weeks, not months, with proven frameworks
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive AI solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <Card key={service.id} className="card-hover group">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-3xl">
                      {service.icon === "Bot" && "🤖"}
                      {service.icon === "Workflow" && "⚙️"}
                      {service.icon === "Lightbulb" && "💡"}
                    </span>
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.shortDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-2">Key Benefits:</h4>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(service.metrics).map(([key, value]) => (
                          <span key={key} className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">
                            {value}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Timeline: {service.timeline}</p>
                      <p className="text-sm text-gray-600">{service.pricing}</p>
                    </div>
                    <Link href={`/services#${service.id}`}>
                      <Button variant="outline" className="w-full">
                        Learn More →
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive GEM Library Showcase */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              See Our AI Solutions in Action
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our library of {METRICS.automationTools} custom AI tools and automation solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {SAMPLE_TOOLS.map((tool) => (
              <Card key={tool.id} className="card-hover">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">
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
                    {tool.demoAvailable && (
                      <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-medium">
                        Demo Available
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-lg">{tool.name}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tool.industry.map((ind) => (
                      <span key={ind} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {ind}
                      </span>
                    ))}
                  </div>
                  <Link href={tool.demoAvailable ? `/tools#${tool.id}` : "/contact"}>
                    <Button variant="ghost" className="w-full text-secondary hover:text-secondary">
                      {tool.demoAvailable ? "Try Demo →" : "Request Demo →"}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/tools">
              <Button size="lg" variant="gradient">
                View Full Library ({METRICS.automationTools} Tools)
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Web Apps Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-orange/10 text-orange rounded-full text-sm font-semibold mb-4">
              🚀 Live Demos Available
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Featured Web Applications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Try our production-ready web apps built with cutting-edge AI technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <WebAppCard
              title="Business Council v3"
              description="Multi-agent AI system with 5 specialized advisors (CEO, CMO, CFO, CTO, COO) providing strategic business guidance"
              url="https://business-council-v3-cepezlaui-marks-projects-4cf51a9a.vercel.app/"
              category="Multi-Agent System"
              features={[
                "5 Expert AI Advisors",
                "Real-time Strategic Analysis",
                "Collaborative Decision Making",
                "Executive-Level Insights"
              ]}
            />
            <WebAppCard
              title="MAB AI Business Calculator"
              description="Interactive ROI calculator for AI automation investments with detailed cost-benefit analysis"
              url="https://mab-ai-business-calculator-two.vercel.app/"
              category="ROI Analysis"
              features={[
                "Real-time ROI Calculations",
                "Cost-Benefit Analysis",
                "Visual Data Insights",
                "Customizable Parameters"
              ]}
            />
            <WebAppCard
              title="Branding Campaign v2"
              description="AI-powered branding campaign generator creating comprehensive marketing strategies"
              url="https://branding-campaign-v2.vercel.app/"
              category="Marketing AI"
              features={[
                "Campaign Strategy Generation",
                "Brand Voice Analysis",
                "Multi-Channel Planning",
                "Creative Asset Recommendations"
              ]}
            />
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              These are just a few examples from our library of {METRICS.webApps} web applications
            </p>
            <Link href="/tools">
              <Button variant="outline" size="lg">
                Explore All Applications →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Industry Focus */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Industry Expertise
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              AI automation solutions tailored for your industry's unique challenges and compliance requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.slice(0, 6).map((industry) => (
              <Card key={industry.id} className="bg-white/10 backdrop-blur-lg border-white/20 text-white card-hover">
                <CardHeader>
                  <div className="w-14 h-14 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl">
                      {industry.icon === "Heart" && "❤️"}
                      {industry.icon === "Radio" && "📡"}
                      {industry.icon === "DollarSign" && "💰"}
                      {industry.icon === "Factory" && "🏭"}
                      {industry.icon === "ShoppingCart" && "🛒"}
                      {industry.icon === "Code" && "💻"}
                      {industry.icon === "Briefcase" && "💼"}
                      {industry.icon === "Truck" && "🚚"}
                      {industry.icon === "GraduationCap" && "🎓"}
                      {industry.icon === "Building" && "🏢"}
                    </span>
                  </div>
                  <CardTitle className="text-xl text-white">{industry.name}</CardTitle>
                  <CardDescription className="text-gray-300 text-sm">
                    {industry.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <ul className="space-y-1">
                      {industry.useCases.slice(0, 3).map((useCase, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-200">
                          <span className="text-accent mt-0.5">✓</span>
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/industries#${industry.id}`}>
                      <Button variant="secondary" size="sm" className="w-full mt-2">
                        Learn More →
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/industries">
              <Button variant="outline" size="lg" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                View All Industries ({INDUSTRIES.length}+)
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Metrics with animated counters */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/10">
              <Counter
                end={12}
                suffix="M+"
                prefix="$"
                className="text-5xl md:text-6xl font-bold text-primary mb-2"
              />
              <div className="text-xl text-gray-600">Revenue Impact Delivered</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/10">
              <Counter
                end={40}
                suffix="+"
                className="text-5xl md:text-6xl font-bold text-secondary mb-2"
              />
              <div className="text-xl text-gray-600">Custom AI Agents Built</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/10">
              <Counter
                end={5000}
                suffix="+"
                className="text-5xl md:text-6xl font-bold text-accent mb-2"
              />
              <div className="text-xl text-gray-600">B2B Accounts Served</div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center text-primary mb-12">
              What Our Clients Say
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((testimonial) => (
                <Card key={testimonial.id} className="card-hover">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-accent text-xl">⭐</span>
                      ))}
                    </div>
                    <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
                    <div className="border-t pt-4">
                      <p className="font-semibold text-primary">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.title}</p>
                      <p className="text-sm text-gray-500">{testimonial.company}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* The MAB Difference */}
          <div>
            <h3 className="text-3xl font-bold text-center text-primary mb-12">
              The MAB Difference
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">🔧</div>
                  <h4 className="font-semibold text-lg mb-2">Technical Depth</h4>
                  <p className="text-sm text-gray-600">Hands-on AI development expertise</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">🏥</div>
                  <h4 className="font-semibold text-lg mb-2">Industry Experience</h4>
                  <p className="text-sm text-gray-600">Healthcare + Telecom specialization</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">🏆</div>
                  <h4 className="font-semibold text-lg mb-2">Proven Track Record</h4>
                  <p className="text-sm text-gray-600">National top-performer credentials</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">⚡</div>
                  <h4 className="font-semibold text-lg mb-2">Rapid Deployment</h4>
                  <p className="text-sm text-gray-600">Weeks, not months</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary/20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-gray-200 mb-10">
            Let's discuss how AI automation can drive measurable results for your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="xl" variant="secondary">
                Schedule Free Assessment
              </Button>
            </Link>
            <Link href="/calculator">
              <Button size="xl" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary">
                Calculate Your ROI
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
