"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY, METRICS } from "@/lib/constants";

export default function AboutPage() {
  const timeline = [
    {
      year: "D1 Basketball",
      title: "Foundation in Competition",
      description: "Developed competitive drive, team collaboration skills, and discipline through Division 1 basketball"
    },
    {
      year: "Verizon Years",
      title: "#2 Nationally Ranked Director",
      description: `Led B2B operations achieving ${METRICS.revenueImpact} in annual revenue, serving ${METRICS.accountsServed} accounts`
    },
    {
      year: "Technical Evolution",
      title: "AI Development Expertise",
      description: `Self-taught AI developer, built ${METRICS.aiAgentsBuilt} custom agents, ${METRICS.webApps} web apps, and ${METRICS.automationTools} automation tools`
    },
    {
      year: "2026",
      title: "MAB AI Strategies Launch",
      description: "Founded to help businesses across all industries leverage AI without enterprise budgets"
    }
  ];

  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <img
                  src="/headshot-placeholder.svg"
                  alt="Mark Bockrath - Founder of MAB AI Strategies"
                  className="w-64 h-64 rounded-2xl shadow-2xl mx-auto md:mx-0 border-4 border-white/20"
                />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Meet {COMPANY.founder}
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Former #2 nationally ranked Verizon Business Director turned AI automation specialist
              </p>
              <p className="text-lg text-gray-200 mb-8">
                Combining enterprise business acumen with technical AI expertise to deliver results-driven solutions
              </p>
              <Link href="/contact">
                <Button size="lg" variant="orange">
                  Let's Connect
                </Button>
              </Link>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8">
              <div className="space-y-6">
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">{METRICS.revenueImpact}</div>
                  <div className="text-gray-200">Revenue Impact Delivered</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">{METRICS.accountsServed}</div>
                  <div className="text-gray-200">B2B Accounts Served</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">{METRICS.aiAgentsBuilt}</div>
                  <div className="text-gray-200">Custom AI Agents Built</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">#2</div>
                  <div className="text-gray-200">National Ranking at Verizon</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mark's Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            The Journey
          </h2>

          <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
            <p className="text-xl leading-relaxed">
              My path to AI automation started on the basketball court. As a Division 1 athlete, I learned what it takes to compete at the highest level: discipline, teamwork, and the drive to constantly improve. These principles became the foundation of everything I've done since.
            </p>

            <h3 className="text-2xl font-bold text-primary mt-12 mb-4">Building Enterprise Success</h3>
            <p>
              At Verizon, I climbed to become the #2 nationally ranked Business Director, managing operations that generated over {METRICS.revenueImpact} in annual revenue and served {METRICS.accountsServed} B2B accounts. But more importantly, I saw firsthand the challenges businesses face: repetitive manual processes, data buried in spreadsheets, and opportunities missed because teams were too busy to act on them.
            </p>

            <p>
              I knew there had to be a better way. The corporate solutions were expensive, slow to implement, and often overkill for what mid-size companies actually needed.
            </p>

            <h3 className="text-2xl font-bold text-primary mt-12 mb-4">The Technical Pivot</h3>
            <p>
              I taught myself to code. Not at a bootcamp or university - I learned by building. I started with simple automation scripts, then moved to web applications, and eventually to sophisticated AI agents. Today, I've built {METRICS.aiAgentsBuilt} custom AI agents, {METRICS.webApps} web applications, and {METRICS.automationTools} automation tools - each one solving real business problems.
            </p>

            <p>
              The combination of enterprise business experience and hands-on technical skills gave me something unique: I could speak both languages. I understood what CFOs cared about AND I could actually build the solutions.
            </p>

            <h3 className="text-2xl font-bold text-primary mt-12 mb-4">Why MAB AI Strategies</h3>
            <p>
              I founded MAB AI Strategies because I believe every business deserves access to AI automation - not just Fortune 500 companies with millions to spend. Healthcare providers shouldn't need a year-long implementation to automate patient communications. Telecom companies shouldn't have to choose between expensive enterprise software and doing everything manually.
            </p>

            <p className="text-xl font-semibold text-primary bg-primary/5 p-6 rounded-lg border-l-4 border-primary">
              My mission is simple: deliver enterprise-grade AI solutions with the speed and flexibility of a technical founder, backed by the business acumen that comes from generating tens of millions in revenue.
            </p>

            <h3 className="text-2xl font-bold text-primary mt-12 mb-4">Beyond Business</h3>
            <p>
              I'm a new father, based in the Greater Philadelphia Area, and I still play basketball daily. The competitive drive hasn't gone anywhere - it's just focused on building AI solutions that actually work and delivering measurable ROI for my clients.
            </p>

            <p>
              When you work with MAB AI Strategies, you're not hiring a faceless agency. You're working directly with someone who has built businesses, closed deals, and written the code. Someone who understands your challenges because I've lived them.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Key Milestones
          </h2>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                </div>
                <Card className="flex-1">
                  <CardContent className="pt-6">
                    <div className="text-sm font-semibold text-secondary mb-2">{item.year}</div>
                    <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Skills & Expertise
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl mb-4">💼</div>
                <h3 className="text-xl font-bold text-primary mb-3">Business Acumen</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Enterprise Sales & Operations</li>
                  <li>• B2B Relationship Management</li>
                  <li>• Revenue Optimization</li>
                  <li>• Strategic Planning</li>
                  <li>• Process Improvement</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl mb-4">⚙️</div>
                <h3 className="text-xl font-bold text-primary mb-3">Technical Skills</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• AI/ML Development</li>
                  <li>• Custom GPT/Agent Building</li>
                  <li>• Full-Stack Development</li>
                  <li>• Automation Architecture</li>
                  <li>• API Integration</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl mb-4">🏥</div>
                <h3 className="text-xl font-bold text-primary mb-3">Industry Focus</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Healthcare Operations</li>
                  <li>• Telecom Solutions</li>
                  <li>• HIPAA Compliance</li>
                  <li>• Enterprise B2B</li>
                  <li>• SaaS Platforms</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary/20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-xl text-gray-200 mb-10">
            Ready to transform your operations with AI? Let's talk about your specific challenges and how I can help.
          </p>
          <Link href="/contact">
            <Button size="xl" variant="secondary">
              Schedule a Conversation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
