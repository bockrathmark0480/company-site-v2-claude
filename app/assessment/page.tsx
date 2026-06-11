"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ASSESSMENT_QUESTIONS, INDUSTRIES } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";

interface Results {
  score: number;
  level: string;
  recommendations: string[];
  estimatedSavings: string;
}

export default function AssessmentPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<Results | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    email: "",
    name: "",
    company: "",
    industry: "",
  });
  const [showContactForm, setShowContactForm] = useState(false);

  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const progress = ((currentQuestion) / totalQuestions) * 100;

  const handleAnswer = (value: number) => {
    const questionId = ASSESSMENT_QUESTIONS[currentQuestion].id.toString();
    setResponses({ ...responses, [questionId]: value });

    if (currentQuestion < totalQuestions - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      setShowContactForm(true);
    }
  };

  const handleSubmit = async () => {
    if (!contactInfo.email) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: contactInfo.email,
          name: contactInfo.name,
          company: contactInfo.company,
          industry: contactInfo.industry,
          responses,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResults(data.results);
        setShowResults(true);
        setShowContactForm(false);
      }
    } catch (error) {
      console.error("Error submitting assessment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateLocalResults = () => {
    const values = Object.values(responses);
    const totalScore = values.reduce((sum, val) => sum + val, 0);
    const maxPossible = values.length * 4;
    const percentageScore = Math.round((totalScore / maxPossible) * 100);

    const level = percentageScore >= 70 ? "Advanced" : percentageScore >= 40 ? "Intermediate" : "Early Stage";

    const recommendations: string[] = [];
    if (responses["1"] && responses["1"] >= 3) {
      recommendations.push("Start with email triage automation to immediately reduce time spent on repetitive tasks.");
    }
    if (responses["2"] && responses["2"] <= 2) {
      recommendations.push("Implement basic workflow automation using Make.com or Zapier to connect your existing tools.");
    }
    if (responses["4"] && responses["4"] <= 2) {
      recommendations.push("Deploy an AI chatbot for FAQs to improve response times and customer satisfaction.");
    }
    if (responses["6"] && responses["6"] <= 2) {
      recommendations.push("Focus on connecting your CRM with other systems to eliminate data silos.");
    }
    if (responses["8"] && responses["8"] <= 2) {
      recommendations.push("Introduce AI-powered document extraction to reduce manual data entry by 75%+.");
    }

    if (percentageScore < 40) {
      recommendations.push("Start with a pilot project in one department to demonstrate ROI before scaling.");
    } else if (percentageScore < 70) {
      recommendations.push("Your foundation is solid - focus on advanced AI agents for complex decision-making.");
    } else {
      recommendations.push("Explore multi-agent AI systems for sophisticated workflow orchestration.");
    }

    return {
      score: percentageScore,
      level,
      recommendations: recommendations.slice(0, 5),
      estimatedSavings: percentageScore < 40 ? "$50,000 - $150,000" : percentageScore < 70 ? "$150,000 - $400,000" : "$400,000 - $1,000,000+",
    };
  };

  const goBack = () => {
    if (showContactForm) {
      setShowContactForm(false);
    } else if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setResponses({});
    setShowResults(false);
    setResults(null);
    setShowContactForm(false);
    setContactInfo({ email: "", name: "", company: "", industry: "" });
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return "text-accent";
    if (score >= 40) return "text-secondary";
    return "text-orange";
  };

  const getScoreBg = (score: number) => {
    if (score >= 70) return "from-accent to-accent/80";
    if (score >= 40) return "from-secondary to-secondary/80";
    return "from-orange to-orange/80";
  };

  return (
    <div className="flex flex-col pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              Free 5-Minute Assessment
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AI Automation Maturity Assessment
            </h1>
            <p className="text-xl text-gray-200">
              Discover your organization's automation readiness and get personalized recommendations for AI implementation.
            </p>
          </div>
        </div>
      </section>

      {/* Assessment Content */}
      <section className="py-12 bg-gray-50 flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {!showResults ? (
            <>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{showContactForm ? "Final Step" : `Question ${currentQuestion + 1} of ${totalQuestions}`}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-secondary to-accent"
                    initial={{ width: 0 }}
                    animate={{ width: showContactForm ? "100%" : `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!showContactForm ? (
                  <motion.div
                    key={currentQuestion}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="shadow-xl">
                      <CardHeader className="border-b bg-gray-50/50">
                        <CardTitle className="text-xl">
                          {ASSESSMENT_QUESTIONS[currentQuestion].question}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="space-y-3">
                          {ASSESSMENT_QUESTIONS[currentQuestion].options.map((option) => (
                            <button
                              key={option.value}
                              onClick={() => handleAnswer(option.value)}
                              className={`w-full text-left p-4 rounded-lg border-2 transition-all hover:border-secondary hover:bg-secondary/5 ${
                                responses[ASSESSMENT_QUESTIONS[currentQuestion].id.toString()] === option.value
                                  ? "border-secondary bg-secondary/5"
                                  : "border-gray-200"
                              }`}
                            >
                              <div className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                                  responses[ASSESSMENT_QUESTIONS[currentQuestion].id.toString()] === option.value
                                    ? "bg-secondary text-white"
                                    : "bg-gray-100 text-gray-600"
                                }`}>
                                  {option.value}
                                </div>
                                <span className="text-gray-700">{option.label}</span>
                              </div>
                            </button>
                          ))}
                        </div>

                        {currentQuestion > 0 && (
                          <Button variant="ghost" className="mt-6" onClick={goBack}>
                            ← Previous Question
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ) : (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="shadow-xl">
                      <CardHeader className="border-b bg-gray-50/50">
                        <CardTitle className="text-xl">Almost Done! Get Your Results</CardTitle>
                        <CardDescription>
                          Enter your email to receive your personalized AI automation roadmap
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input
                              id="email"
                              type="email"
                              value={contactInfo.email}
                              onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                              placeholder="you@company.com"
                              required
                            />
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="name">Your Name</Label>
                              <Input
                                id="name"
                                value={contactInfo.name}
                                onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                                placeholder="John Smith"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="company">Company</Label>
                              <Input
                                id="company"
                                value={contactInfo.company}
                                onChange={(e) => setContactInfo({ ...contactInfo, company: e.target.value })}
                                placeholder="Acme Inc"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="industry">Industry</Label>
                            <select
                              id="industry"
                              value={contactInfo.industry}
                              onChange={(e) => setContactInfo({ ...contactInfo, industry: e.target.value })}
                              className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                            >
                              <option value="">Select your industry...</option>
                              {INDUSTRIES.map((ind) => (
                                <option key={ind.id} value={ind.id}>{ind.name}</option>
                              ))}
                              <option value="other">Other</option>
                            </select>
                          </div>

                          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                            <p className="text-sm text-blue-800">
                              We'll send your detailed assessment results and personalized recommendations to your email.
                              Your data is secure and never shared.
                            </p>
                          </div>

                          <div className="flex gap-4 pt-4">
                            <Button variant="ghost" onClick={goBack}>
                              ← Back
                            </Button>
                            <Button
                              variant="gradient"
                              className="flex-1"
                              onClick={handleSubmit}
                              disabled={!contactInfo.email || isSubmitting}
                            >
                              {isSubmitting ? "Analyzing..." : "Get My Results"}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            /* Results Display */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Score Card */}
              <Card className={`bg-gradient-to-br ${getScoreBg(results?.score || 0)} text-white shadow-2xl overflow-hidden`}>
                <CardContent className="pt-8 pb-8">
                  <div className="text-center">
                    <div className="text-8xl font-bold mb-2">{results?.score}</div>
                    <div className="text-2xl font-medium opacity-90">out of 100</div>
                    <div className="mt-4 inline-block px-4 py-2 bg-white/20 rounded-full">
                      <span className="font-semibold">{results?.level}</span> - Automation Maturity
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What This Means */}
              <Card>
                <CardHeader>
                  <CardTitle>What This Means</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(results?.score || 0) >= 70 ? (
                      <p className="text-gray-700">
                        <strong className="text-accent">Excellent!</strong> Your organization has a strong foundation in automation.
                        You're ready for advanced AI solutions like multi-agent systems and predictive analytics.
                        Focus on optimization and scaling your existing automation infrastructure.
                      </p>
                    ) : (results?.score || 0) >= 40 ? (
                      <p className="text-gray-700">
                        <strong className="text-secondary">Good Progress!</strong> You have some automation in place and are well-positioned
                        for the next level. Focus on connecting systems, eliminating data silos, and implementing AI-powered workflows
                        for maximum impact.
                      </p>
                    ) : (
                      <p className="text-gray-700">
                        <strong className="text-orange">High Growth Potential!</strong> Your organization has significant opportunities
                        for automation. Start with quick wins that demonstrate clear ROI, then build momentum for larger initiatives.
                        The good news? You'll see the biggest relative gains!
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Estimated Savings */}
              <Card className="border-2 border-accent/30">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Estimated Annual Savings Potential</h3>
                      <p className="text-gray-600 text-sm">Based on your organization profile and automation maturity</p>
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-accent">
                      {results?.estimatedSavings}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Personalized Recommendations</CardTitle>
                  <CardDescription>Prioritized steps to accelerate your AI automation journey</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {results?.recommendations.map((rec, index) => (
                      <div key={index} className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0 font-semibold">
                          {index + 1}
                        </div>
                        <p className="text-gray-700 pt-1">{rec}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card className="bg-primary text-white">
                <CardContent className="pt-6 pb-6">
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-bold">Ready to Act on These Insights?</h3>
                    <p className="text-gray-200 max-w-2xl mx-auto">
                      Schedule a free 30-minute consultation to discuss your specific situation and create a customized automation roadmap.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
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
                </CardContent>
              </Card>

              {/* Reset */}
              <div className="text-center">
                <Button variant="ghost" onClick={resetAssessment}>
                  Take Assessment Again
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
