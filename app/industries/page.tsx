"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { INDUSTRIES } from "@/lib/constants";

export default function IndustriesPage() {
  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Industry-Specific AI Solutions
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Deep expertise in healthcare and telecom with proven results
            </p>
          </div>
        </div>
      </section>

      {/* Industries Details */}
      {INDUSTRIES.map((industry, index) => (
        <section
          key={industry.id}
          id={industry.id}
          className={index % 2 === 0 ? "py-20 bg-white" : "py-20 bg-gray-50"}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <div className="w-20 h-20 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-4xl">
                    {industry.icon === "Heart" && "❤️"}
                    {industry.icon === "Radio" && "📡"}
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-primary mb-4">{industry.name}</h2>
                <p className="text-xl text-gray-600 mb-8">{industry.description}</p>

                {industry.id === "healthcare" && (
                  <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-lg mb-6">
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <span>🔒</span> HIPAA Compliance
                    </h3>
                    <p className="text-gray-700">
                      All our healthcare solutions are built with HIPAA compliance at their core, including data encryption, access controls, audit logging, and secure data handling.
                    </p>
                  </div>
                )}

                <Link href="/contact">
                  <Button size="lg" variant="gradient">
                    Discuss Your {industry.name} Project
                  </Button>
                </Link>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Common Use Cases</CardTitle>
                    <CardDescription>
                      How AI automation transforms {industry.name.toLowerCase()} operations
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {industry.useCases.map((useCase, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-accent text-xl mt-1">✓</span>
                          <div>
                            <p className="font-medium text-gray-900">{useCase}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Key Benefits</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {industry.benefits.map((benefit, idx) => (
                        <div
                          key={idx}
                          className="bg-gradient-to-br from-secondary/10 to-accent/10 p-4 rounded-lg text-center"
                        >
                          <p className="font-medium text-gray-900">{benefit}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Case Studies Placeholder */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-200">
              Real results from real clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-white">Healthcare Provider Network</CardTitle>
                <CardDescription className="text-gray-200">
                  Regional healthcare system with 15 clinics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p>
                    Implemented automated patient communication system reducing no-shows by 40% and freeing up 20 hours per week of staff time.
                  </p>
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent">40%</div>
                      <div className="text-sm text-gray-200">Fewer No-Shows</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent">20hrs</div>
                      <div className="text-sm text-gray-200">Saved per Week</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent">95%</div>
                      <div className="text-sm text-gray-200">Satisfaction</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-white">Telecom Service Provider</CardTitle>
                <CardDescription className="text-gray-200">
                  Mid-size telecom company serving 50,000+ customers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p>
                    Automated quote-to-cash process reducing processing time from days to minutes and increasing sales team productivity by 60%.
                  </p>
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent">10x</div>
                      <div className="text-sm text-gray-200">Faster Processing</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent">60%</div>
                      <div className="text-sm text-gray-200">More Productive</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent">$2M</div>
                      <div className="text-sm text-gray-200">Annual Savings</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's discuss how AI can solve your specific industry challenges
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="xl" variant="gradient">
                Schedule Consultation
              </Button>
            </Link>
            <Link href="/calculator">
              <Button size="xl" variant="outline">
                Calculate ROI
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
