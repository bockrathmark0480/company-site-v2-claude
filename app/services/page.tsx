"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SERVICES, FAQS } from "@/lib/constants";

export default function ServicesPage() {
  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              AI Solutions That Drive Real Results
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Custom AI automation and consulting services designed to transform your healthcare or telecom operations
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Schedule Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Details */}
      {SERVICES.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={index % 2 === 0 ? "py-20 bg-white" : "py-20 bg-gray-50"}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Icon and Title */}
              <div>
                <div className="w-20 h-20 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-4xl">
                    {service.icon === "Bot" && "🤖"}
                    {service.icon === "Workflow" && "⚙️"}
                    {service.icon === "Lightbulb" && "💡"}
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-primary mb-4">{service.title}</h2>
                <p className="text-xl text-gray-600 mb-6">{service.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {Object.entries(service.metrics).map(([key, value]) => (
                    <div key={key} className="bg-gradient-to-br from-secondary/10 to-accent/10 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-primary">{value}</div>
                      <div className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p>⏱️ <strong>Timeline:</strong> {service.timeline}</p>
                  <p>💰 <strong>Investment:</strong> {service.pricing}</p>
                </div>
              </div>

              {/* Process & Details */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Our Process</CardTitle>
                    <CardDescription>How we deliver results</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-4">
                      {service.process.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-white font-semibold text-sm flex-shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-gray-700 pt-1">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>

                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Use Cases</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.useCases.map((useCase, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-accent mt-1">✓</span>
                          <span className="text-gray-700">{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {FAQS.map((faq, index) => (
              <Card key={index} className="card-hover">
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary/20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-200 mb-10">
            Schedule a free consultation to discuss your specific needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="xl" variant="secondary">
                Book Strategy Call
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
