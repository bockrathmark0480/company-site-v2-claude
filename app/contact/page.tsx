"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { COMPANY } from "@/lib/constants";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    industry: "",
    message: "",
    budget: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        industry: "",
        message: "",
        budget: ""
      });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Let's Transform Your Business Together
            </h1>
            <p className="text-xl text-gray-200">
              Schedule a free consultation to discuss your AI automation needs
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl">Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {submitStatus === "success" && (
                    <div className="mb-6 p-4 bg-accent/10 border border-accent rounded-lg text-accent">
                      ✓ Thank you! We'll be in touch within 24 hours.
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="John Smith"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name *</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          required
                          placeholder="Acme Corp"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="industry">Industry *</Label>
                        <select
                          id="industry"
                          name="industry"
                          value={formData.industry}
                          onChange={handleChange}
                          required
                          className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                        >
                          <option value="">Select industry...</option>
                          <option value="healthcare">Healthcare</option>
                          <option value="telecom">Telecom</option>
                          <option value="technology">Technology</option>
                          <option value="finance">Finance</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget Range (Optional)</Label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                      >
                        <option value="">Select budget range...</option>
                        <option value="10k-25k">$10,000 - $25,000</option>
                        <option value="25k-50k">$25,000 - $50,000</option>
                        <option value="50k-100k">$50,000 - $100,000</option>
                        <option value="100k+">$100,000+</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Tell Us About Your Project *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Describe your automation needs, current challenges, and goals..."
                        rows={6}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      variant="gradient"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message →"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* What to Expect */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>What to Expect</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-white font-semibold text-sm flex-shrink-0">1</span>
                      <div>
                        <h4 className="font-semibold text-primary mb-1">Response within 24 hours</h4>
                        <p className="text-sm text-gray-600">We'll review your message and reach out to schedule a call</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-white font-semibold text-sm flex-shrink-0">2</span>
                      <div>
                        <h4 className="font-semibold text-primary mb-1">Free consultation (30-45 minutes)</h4>
                        <p className="text-sm text-gray-600">We'll discuss your challenges, goals, and potential solutions</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-white font-semibold text-sm flex-shrink-0">3</span>
                      <div>
                        <h4 className="font-semibold text-primary mb-1">Custom proposal</h4>
                        <p className="text-sm text-gray-600">Receive a detailed proposal with timeline, deliverables, and investment</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {/* Direct Contact */}
              <Card>
                <CardHeader>
                  <CardTitle>Direct Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Email</div>
                    <a href={`mailto:${COMPANY.email}`} className="text-secondary hover:underline font-medium">
                      {COMPANY.email}
                    </a>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Phone</div>
                    <a href={`tel:${COMPANY.phone}`} className="text-secondary hover:underline font-medium">
                      {COMPANY.phone}
                    </a>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Location</div>
                    <p className="font-medium">{COMPANY.location}</p>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="text-sm text-gray-600 mb-2">Connect on LinkedIn</div>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-secondary hover:underline font-medium"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      Connect with Mark
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Schedule Calendar */}
              <Card className="bg-gradient-to-br from-secondary/5 to-accent/5">
                <CardHeader>
                  <CardTitle>Prefer to Schedule Directly?</CardTitle>
                  <CardDescription>
                    Book a time that works for you
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" className="w-full" onClick={() => {
                    // This would integrate with Calendly or similar
                    alert("Calendly integration would open here");
                  }}>
                    View Calendar →
                  </Button>
                </CardContent>
              </Card>

              {/* FAQ Link */}
              <Card>
                <CardHeader>
                  <CardTitle>Have Questions?</CardTitle>
                  <CardDescription>
                    Check out our frequently asked questions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <a href="/services#faq" className="text-secondary hover:underline font-medium">
                    View FAQs →
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
