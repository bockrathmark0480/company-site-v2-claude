"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { INDUSTRIES } from "@/lib/constants";

// Sample case studies (would come from database in production)
const CASE_STUDIES = [
  {
    id: "manufacturing-document-automation",
    title: "280 Hours Weekly Saved with Document Automation",
    client: "Pacific Manufacturing Group",
    industry: "manufacturing",
    companySize: "500-1000",
    challenge: "Manual invoice processing and vendor communication was consuming significant staff time, with error rates exceeding 8% and processing delays averaging 5 days.",
    solution: "Implemented AI-powered document processing with automated data extraction, validation against purchase orders, and intelligent routing for approvals.",
    technologies: ["Document AI", "OCR", "Make.com", "ERP Integration"],
    results: {
      timeSaved: "280 hours/week",
      costReduction: "$450,000/year",
      errorReduction: "95%",
      processingTime: "From 5 days to 4 hours",
    },
    timelineWeeks: 8,
    testimonial: "The invoice processing automation handles 80% of our AP workload automatically. Our team now focuses on strategic vendor relationships instead of data entry.",
    testimonialAuthor: "David Thompson",
    testimonialRole: "CFO",
    featured: true,
  },
  {
    id: "healthcare-patient-communication",
    title: "40% Reduction in No-Shows with AI Communication",
    client: "Regional Healthcare Network",
    industry: "healthcare",
    companySize: "200-500",
    challenge: "High patient no-show rates (28%) were causing revenue loss and scheduling inefficiencies. Staff spent excessive time on manual appointment reminders.",
    solution: "Deployed multi-channel AI communication system with personalized reminders via SMS, email, and voice, plus intelligent rescheduling assistance.",
    technologies: ["AI Communication Platform", "HIPAA-Compliant APIs", "Scheduling Integration"],
    results: {
      noShowReduction: "40%",
      revenueRecovered: "$320,000/year",
      staffTimeSaved: "120 hours/week",
      patientSatisfaction: "+25% improvement",
    },
    timelineWeeks: 6,
    testimonial: "The patient communication automation has transformed our practice. We've reduced no-shows by 40% and our staff can focus on patient care instead of phone calls.",
    testimonialAuthor: "Dr. Sarah Johnson",
    testimonialRole: "Chief Medical Officer",
    featured: true,
  },
  {
    id: "telecom-sales-automation",
    title: "90% Faster Quote Processing with Sales Automation",
    client: "TelecomX Solutions",
    industry: "telecom",
    companySize: "1000-2000",
    challenge: "Complex quote-to-cash process taking 3-5 days, with sales reps spending 40% of time on administrative tasks instead of selling.",
    solution: "Built custom AI sales stack including automated quote generation, intelligent pricing, approval workflows, and CRM integration.",
    technologies: ["Custom AI Agents", "Salesforce Integration", "CPQ Logic", "DocuSign"],
    results: {
      quoteTime: "From 3-5 days to 4 hours",
      salesProductivity: "+35%",
      dealVelocity: "+45%",
      annualRevenueImpact: "$2.1M",
    },
    timelineWeeks: 12,
    testimonial: "Mark's AI agents have automated our entire quote-to-cash process. What used to take days now happens in minutes. The ROI was clear within the first quarter.",
    testimonialAuthor: "Michael Chen",
    testimonialRole: "VP of Operations",
    featured: true,
  },
  {
    id: "legal-contract-review",
    title: "90% Faster Contract Review with AI Analysis",
    client: "Williams & Associates Law Firm",
    industry: "professional-services",
    companySize: "50-200",
    challenge: "Contract review process was time-intensive, with senior attorneys spending 15-20 hours per complex contract. Consistency varied across reviewers.",
    solution: "Implemented AI-powered contract analysis suite that identifies key terms, risks, obligations, and anomalies, with comparison against clause libraries.",
    technologies: ["GPT-4", "Document AI", "Custom Training", "Knowledge Base"],
    results: {
      reviewTime: "90% reduction",
      consistencyScore: "98%",
      billableHoursRecovered: "800 hours/quarter",
      clientSatisfaction: "+30%",
    },
    timelineWeeks: 10,
    testimonial: "The contract analysis tool has revolutionized our review process. What took hours now takes minutes, with better accuracy than manual review.",
    testimonialAuthor: "Amanda Williams",
    testimonialRole: "Managing Partner",
    featured: true,
  },
  {
    id: "retail-inventory-optimization",
    title: "30% Reduction in Stockouts with Predictive AI",
    client: "RetailPro Inc",
    industry: "retail",
    companySize: "500-1000",
    challenge: "Frequent stockouts (12% of SKUs) causing lost sales, while overstocking tied up $2M+ in excess inventory. Manual forecasting couldn't keep pace.",
    solution: "Deployed AI-powered demand forecasting and inventory optimization with automated reorder triggers and supplier communication.",
    technologies: ["Machine Learning", "ERP Integration", "Supplier APIs", "Real-time Analytics"],
    results: {
      stockoutReduction: "30%",
      inventoryCarryingCost: "-25%",
      lostSalesRecovered: "$800K/year",
      forecastAccuracy: "94%",
    },
    timelineWeeks: 10,
    testimonial: "The inventory automation system has virtually eliminated stockouts while reducing our carrying costs. It's like having a crystal ball for demand.",
    testimonialAuthor: "Jennifer Martinez",
    testimonialRole: "Director of Customer Experience",
    featured: false,
  },
  {
    id: "finance-loan-processing",
    title: "75% Faster Loan Processing with AI Automation",
    client: "Midwest Regional Bank",
    industry: "finance",
    companySize: "200-500",
    challenge: "Loan application processing taking 7-10 days average, with high abandonment rates. Manual document verification was the primary bottleneck.",
    solution: "Implemented AI document verification, automated credit analysis, and intelligent workflow routing with compliance checks built in.",
    technologies: ["Document AI", "Credit APIs", "Compliance Automation", "CRM Integration"],
    results: {
      processingTime: "75% reduction",
      applicationAbandonment: "-40%",
      complianceAccuracy: "99.5%",
      loanVolume: "+55%",
    },
    timelineWeeks: 14,
    testimonial: "The automation has transformed our lending operations. We're processing more loans faster while actually improving our compliance posture.",
    testimonialAuthor: "Robert Kim",
    testimonialRole: "SVP of Operations",
    featured: false,
  },
];

export default function CaseStudiesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState("all");

  const filteredStudies = selectedIndustry === "all"
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.industry === selectedIndustry);

  const featuredStudies = CASE_STUDIES.filter((cs) => cs.featured);

  const getIndustryName = (industryId: string) => {
    return INDUSTRIES.find((i) => i.id === industryId)?.name || industryId;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formatResults = (results: any) => {
    return Object.entries(results)
      .filter(([, value]) => value !== undefined && value !== null)
      .map(([key, value]) => ({
        label: key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase()),
        value: String(value),
      }));
  };

  return (
    <div className="flex flex-col pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              Real Results from Real Clients
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Case Studies
            </h1>
            <p className="text-xl text-gray-200">
              Discover how organizations across industries are transforming their operations with AI automation.
              Real challenges, real solutions, real results.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Filter */}
      <section className="py-8 bg-white border-b sticky top-20 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedIndustry === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedIndustry("all")}
            >
              All Industries
            </Button>
            {INDUSTRIES.slice(0, 8).map((ind) => (
              <Button
                key={ind.id}
                variant={selectedIndustry === ind.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedIndustry(ind.id)}
              >
                {ind.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      {selectedIndustry === "all" && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-primary mb-8">Featured Success Stories</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredStudies.slice(0, 2).map((study) => (
                <Card key={study.id} className="shadow-xl hover:shadow-2xl transition-shadow overflow-hidden">
                  <div className="bg-gradient-to-r from-secondary/10 to-accent/10 p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-secondary text-white text-xs px-3 py-1 rounded-full font-medium">
                        Featured
                      </span>
                      <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                        {getIndustryName(study.industry)}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-2">{study.title}</h3>
                    <p className="text-gray-600">{study.client}</p>
                  </div>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {formatResults(study.results).slice(0, 4).map((result, idx) => (
                        <div key={idx} className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-accent">{result.value}</div>
                          <div className="text-xs text-gray-600">{result.label}</div>
                        </div>
                      ))}
                    </div>
                    <blockquote className="border-l-4 border-secondary pl-4 italic text-gray-600 mb-4">
                      "{study.testimonial}"
                    </blockquote>
                    <p className="text-sm text-gray-500 mb-4">
                      — {study.testimonialAuthor}, {study.testimonialRole}
                    </p>
                    <Button variant="gradient" className="w-full">
                      Read Full Case Study
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Case Studies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-8">
            {selectedIndustry === "all" ? "All Case Studies" : `${getIndustryName(selectedIndustry)} Case Studies`}
          </h2>

          {filteredStudies.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No case studies available for this industry yet.</p>
              <Button variant="outline" onClick={() => setSelectedIndustry("all")}>
                View All Case Studies
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudies.map((study) => (
                <Card key={study.id} className="card-hover flex flex-col">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                        {getIndustryName(study.industry)}
                      </span>
                      <span className="text-gray-400 text-xs">{study.timelineWeeks} weeks</span>
                    </div>
                    <CardTitle className="text-lg">{study.title}</CardTitle>
                    <CardDescription>{study.client} • {study.companySize} employees</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{study.challenge}</p>

                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {formatResults(study.results).slice(0, 2).map((result, idx) => (
                        <div key={idx} className="text-center p-2 bg-accent/5 rounded">
                          <div className="text-sm font-bold text-accent">{result.value}</div>
                          <div className="text-xs text-gray-500">{result.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4 mt-auto">
                      {study.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Become Our Next Success Story?
          </h2>
          <p className="text-xl text-gray-200 mb-10">
            Schedule a free consultation to discuss how AI automation can transform your operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">
                Schedule Free Consultation
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/calculator">
                Calculate Your ROI
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
