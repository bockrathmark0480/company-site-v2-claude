"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { INDUSTRIES } from "@/lib/constants";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

interface FormData {
  industry: string;
  companySize: string;
  annualRevenue: string;
  automationLevel: number;
  repetitiveTasks: string;
  avgTimePerTask: string;
  employeesDoingTasks: string;
  avgHourlyCost: string;
  processesToAutomate: string[];
  timeline: string;
  supportLevel: string;
  email: string;
  name: string;
  company: string;
}

const initialFormData: FormData = {
  industry: "",
  companySize: "",
  annualRevenue: "",
  automationLevel: 0,
  repetitiveTasks: "",
  avgTimePerTask: "",
  employeesDoingTasks: "",
  avgHourlyCost: "",
  processesToAutomate: [],
  timeline: "",
  supportLevel: "",
  email: "",
  name: "",
  company: "",
};

const COLORS = ["#0A2463", "#00D9FF", "#00F5A0", "#FF6B35"];

export default function CalculatorPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showResults, setShowResults] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (value: string) => {
    const current = formData.processesToAutomate;
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    setFormData({
      ...formData,
      processesToAutomate: updated,
    });
  };

  const calculateROI = () => {
    const numTasks = parseFloat(formData.repetitiveTasks) || 0;
    const timePerTask = parseFloat(formData.avgTimePerTask) || 0;
    const numEmployees = parseFloat(formData.employeesDoingTasks) || 0;
    const hourlyCost = parseFloat(formData.avgHourlyCost) || 0;

    const currentAnnualCost = numTasks * timePerTask * numEmployees * hourlyCost * 52;
    const timeSavingsPercentage = 0.7;
    const annualSavings = currentAnnualCost * timeSavingsPercentage;

    const baseCost = 15000;
    const numProcesses = formData.processesToAutomate.length || 1;
    const complexityFactor = formData.supportLevel === "full" ? 1.3 : formData.supportLevel === "basic" ? 1.1 : 1;
    const timelineFactor = formData.timeline === "asap" ? 1.2 : formData.timeline === "normal" ? 1 : 0.9;
    const implementationCost = Math.round((baseCost + (numProcesses * 5000)) * complexityFactor * timelineFactor);

    const monthlySavings = annualSavings / 12;
    const paybackPeriod = monthlySavings > 0 ? implementationCost / monthlySavings : 0;
    const threeYearValue = (annualSavings * 3) - implementationCost;
    const fiveYearValue = (annualSavings * 5) - implementationCost;
    const roiPercentage = implementationCost > 0 ? ((threeYearValue) / implementationCost) * 100 : 0;

    // Calculate time savings
    const weeklyHoursSaved = numTasks * timePerTask * timeSavingsPercentage;
    const annualHoursSaved = weeklyHoursSaved * 52;

    // Projection data
    const projectionData = [
      { year: "Year 1", savings: annualSavings, cumulative: annualSavings - implementationCost },
      { year: "Year 2", savings: annualSavings, cumulative: (annualSavings * 2) - implementationCost },
      { year: "Year 3", savings: annualSavings, cumulative: threeYearValue },
      { year: "Year 4", savings: annualSavings, cumulative: (annualSavings * 4) - implementationCost },
      { year: "Year 5", savings: annualSavings, cumulative: fiveYearValue },
    ];

    // Cost breakdown data
    const costBreakdownData = [
      { name: "Savings", value: annualSavings },
      { name: "Implementation", value: implementationCost },
    ];

    return {
      currentAnnualCost,
      annualSavings,
      implementationCost,
      paybackPeriod,
      threeYearValue,
      fiveYearValue,
      roiPercentage,
      weeklyHoursSaved,
      annualHoursSaved,
      projectionData,
      costBreakdownData,
    };
  };

  const results = showResults ? calculateROI() : null;

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const resetCalculator = () => {
    setStep(1);
    setFormData(initialFormData);
    setShowResults(false);
    setEmailSent(false);
  };

  const sendResultsEmail = async () => {
    if (!formData.email || !results) return;

    setIsGeneratingPDF(true);
    try {
      // In a real implementation, this would call an API to generate and email the PDF
      await new Promise(resolve => setTimeout(resolve, 1500));
      setEmailSent(true);
    } catch (error) {
      console.error("Error sending email:", error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const processes = [
    "Data entry & processing",
    "Customer communication",
    "Reporting & analytics",
    "Lead qualification",
    "Document processing",
    "Invoice & billing",
    "Scheduling & coordination",
    "Quality assurance",
    "Inventory management",
    "HR & onboarding",
  ];

  return (
    <div className="flex flex-col pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              Free AI Investment Analysis
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AI ROI Calculator
            </h1>
            <p className="text-xl text-gray-200">
              Calculate your potential return on investment from AI automation. Get personalized savings projections, payback periods, and a downloadable PDF report.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 bg-gray-50 flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {!showResults ? (
            <>
              {/* Progress Indicator */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                          step >= s
                            ? "bg-secondary text-white shadow-lg"
                            : "bg-gray-300 text-gray-600"
                        }`}
                      >
                        {step > s ? "✓" : s}
                      </div>
                      {s < 4 && (
                        <div
                          className={`h-1 flex-1 mx-2 transition-all ${
                            step > s ? "bg-secondary" : "bg-gray-300"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-sm text-gray-600">
                  <div className={step === 1 ? "font-semibold text-secondary" : ""}>Business Profile</div>
                  <div className={step === 2 ? "font-semibold text-secondary" : ""}>Process Analysis</div>
                  <div className={step === 3 ? "font-semibold text-secondary" : ""}>Solution Scope</div>
                  <div className={step === 4 ? "font-semibold text-secondary" : ""}>Review</div>
                </div>
              </div>

              <Card className="shadow-xl">
                <CardHeader className="border-b bg-gray-50/50">
                  <CardTitle className="text-2xl">
                    {step === 1 && "Step 1: Business Profile"}
                    {step === 2 && "Step 2: Process Analysis"}
                    {step === 3 && "Step 3: AI Solution Scope"}
                    {step === 4 && "Step 4: Review & Calculate"}
                  </CardTitle>
                  <CardDescription>
                    {step === 1 && "Tell us about your organization to customize your ROI analysis"}
                    {step === 2 && "Help us understand the processes you want to automate"}
                    {step === 3 && "Define your automation goals and preferences"}
                    {step === 4 && "Review your inputs and get your personalized ROI projection"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  {/* Step 1: Business Profile */}
                  {step === 1 && (
                    <div className="space-y-6">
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
                          <option value="">Select your industry...</option>
                          {INDUSTRIES.map((ind) => (
                            <option key={ind.id} value={ind.id}>{ind.name}</option>
                          ))}
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="companySize">Number of Employees *</Label>
                          <select
                            id="companySize"
                            name="companySize"
                            value={formData.companySize}
                            onChange={handleChange}
                            required
                            className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                          >
                            <option value="">Select range...</option>
                            <option value="10-50">10-50 employees</option>
                            <option value="50-200">50-200 employees</option>
                            <option value="200-500">200-500 employees</option>
                            <option value="500-1000">500-1,000 employees</option>
                            <option value="1000-2000">1,000-2,000 employees</option>
                            <option value="2000+">2,000+ employees</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="annualRevenue">Annual Revenue Range *</Label>
                          <select
                            id="annualRevenue"
                            name="annualRevenue"
                            value={formData.annualRevenue}
                            onChange={handleChange}
                            required
                            className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                          >
                            <option value="">Select range...</option>
                            <option value="1m-5m">$1M - $5M</option>
                            <option value="5m-10m">$5M - $10M</option>
                            <option value="10m-25m">$10M - $25M</option>
                            <option value="25m-50m">$25M - $50M</option>
                            <option value="50m-100m">$50M - $100M</option>
                            <option value="100m+">$100M+</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label>Current Automation Level: <span className="text-secondary font-semibold">{formData.automationLevel}%</span></Label>
                        <input
                          type="range"
                          name="automationLevel"
                          min="0"
                          max="100"
                          value={formData.automationLevel}
                          onChange={handleChange}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-secondary"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>No automation</span>
                          <span>Some tools</span>
                          <span>Highly automated</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Process Analysis */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6">
                        <p className="text-sm text-blue-800">
                          <strong>Tip:</strong> Think about tasks your team performs daily or weekly that follow repetitive patterns. These are prime candidates for automation.
                        </p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="repetitiveTasks">Repetitive Tasks per Week *</Label>
                          <Input
                            id="repetitiveTasks"
                            name="repetitiveTasks"
                            type="number"
                            value={formData.repetitiveTasks}
                            onChange={handleChange}
                            required
                            placeholder="e.g., 100"
                          />
                          <p className="text-xs text-gray-500">Total number of repetitive tasks across your team</p>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="avgTimePerTask">Average Time per Task (hours) *</Label>
                          <Input
                            id="avgTimePerTask"
                            name="avgTimePerTask"
                            type="number"
                            step="0.1"
                            value={formData.avgTimePerTask}
                            onChange={handleChange}
                            required
                            placeholder="e.g., 0.5"
                          />
                          <p className="text-xs text-gray-500">Average duration of each task</p>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="employeesDoingTasks">Employees Doing These Tasks *</Label>
                          <Input
                            id="employeesDoingTasks"
                            name="employeesDoingTasks"
                            type="number"
                            value={formData.employeesDoingTasks}
                            onChange={handleChange}
                            required
                            placeholder="e.g., 5"
                          />
                          <p className="text-xs text-gray-500">Number of team members involved</p>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="avgHourlyCost">Fully-Loaded Hourly Cost ($) *</Label>
                          <Input
                            id="avgHourlyCost"
                            name="avgHourlyCost"
                            type="number"
                            value={formData.avgHourlyCost}
                            onChange={handleChange}
                            required
                            placeholder="e.g., 50"
                          />
                          <p className="text-xs text-gray-500">Include salary, benefits, and overhead</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: AI Solution Scope */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <Label>Which Processes Would You Like to Automate? *</Label>
                        <div className="grid md:grid-cols-2 gap-2">
                          {processes.map((process) => (
                            <label
                              key={process}
                              className={`flex items-center gap-3 cursor-pointer p-3 rounded-lg border transition-all ${
                                formData.processesToAutomate.includes(process)
                                  ? "border-secondary bg-secondary/5"
                                  : "border-gray-200 hover:bg-gray-50"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={formData.processesToAutomate.includes(process)}
                                onChange={() => handleCheckboxChange(process)}
                                className="w-5 h-5 text-secondary rounded focus:ring-secondary"
                              />
                              <span className="text-sm">{process}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="timeline">Implementation Timeline *</Label>
                          <select
                            id="timeline"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            required
                            className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                          >
                            <option value="">Select timeline...</option>
                            <option value="asap">Fast Track (4-6 weeks)</option>
                            <option value="normal">Standard (8-12 weeks)</option>
                            <option value="flexible">Flexible (3-6 months)</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="supportLevel">Support Level *</Label>
                          <select
                            id="supportLevel"
                            name="supportLevel"
                            value={formData.supportLevel}
                            onChange={handleChange}
                            required
                            className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                          >
                            <option value="">Select support level...</option>
                            <option value="full">Full Support & Training</option>
                            <option value="basic">Standard Support</option>
                            <option value="minimal">Self-Service</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Review */}
                  {step === 4 && (
                    <div className="space-y-6">
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <h4 className="font-semibold text-primary text-lg mb-4">Your Inputs Summary</h4>
                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div className="flex justify-between py-2 border-b border-gray-200">
                            <span className="text-gray-600">Industry</span>
                            <span className="font-medium">{INDUSTRIES.find(i => i.id === formData.industry)?.name || formData.industry}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-200">
                            <span className="text-gray-600">Company Size</span>
                            <span className="font-medium">{formData.companySize} employees</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-200">
                            <span className="text-gray-600">Tasks/Week</span>
                            <span className="font-medium">{formData.repetitiveTasks}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-200">
                            <span className="text-gray-600">Time/Task</span>
                            <span className="font-medium">{formData.avgTimePerTask} hours</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-200">
                            <span className="text-gray-600">Employees</span>
                            <span className="font-medium">{formData.employeesDoingTasks}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-200">
                            <span className="text-gray-600">Hourly Cost</span>
                            <span className="font-medium">${formData.avgHourlyCost}</span>
                          </div>
                          <div className="md:col-span-2 py-2">
                            <span className="text-gray-600">Processes to Automate:</span>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {formData.processesToAutomate.map((p) => (
                                <span key={p} className="bg-secondary/10 text-secondary px-2 py-1 rounded text-xs">
                                  {p}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label className="text-base font-semibold">Get Your Detailed Report (Optional)</Label>
                        <div className="grid md:grid-cols-3 gap-4">
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                          />
                          <Input
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email address"
                          />
                          <Input
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Company name"
                          />
                        </div>
                        <p className="text-xs text-gray-500">
                          Enter your email to receive a detailed PDF report with your ROI analysis.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex gap-4 mt-8 pt-6 border-t">
                    {step > 1 && (
                      <Button variant="outline" onClick={prevStep}>
                        ← Previous
                      </Button>
                    )}
                    {step < 4 ? (
                      <Button
                        variant="gradient"
                        onClick={nextStep}
                        className="ml-auto"
                      >
                        Next →
                      </Button>
                    ) : (
                      <Button
                        variant="gradient"
                        onClick={handleSubmit}
                        className="ml-auto"
                        size="lg"
                      >
                        Calculate My ROI
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            /* Results Display */
            <div ref={resultsRef} className="space-y-8">
              <Card className="bg-gradient-to-br from-primary to-primary/90 text-white shadow-2xl">
                <CardContent className="pt-8 pb-8">
                  <div className="text-center">
                    <h2 className="text-3xl font-bold mb-2">Your AI ROI Projection</h2>
                    <p className="text-gray-200">Based on your inputs, here's what AI automation could deliver</p>
                  </div>
                </CardContent>
              </Card>

              {/* Key Metrics Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border-2 border-accent/50 hover:border-accent transition-all">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-accent mb-1">
                      {formatCurrency(results?.annualSavings || 0)}
                    </div>
                    <div className="text-gray-600 font-medium">Annual Savings</div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-secondary/50 hover:border-secondary transition-all">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-secondary mb-1">
                      {results?.paybackPeriod.toFixed(1)} mo
                    </div>
                    <div className="text-gray-600 font-medium">Payback Period</div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/50 hover:border-primary transition-all">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                      {results?.roiPercentage.toFixed(0)}%
                    </div>
                    <div className="text-gray-600 font-medium">3-Year ROI</div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-orange/50 hover:border-orange transition-all">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-orange mb-1">
                      {Math.round(results?.weeklyHoursSaved || 0)}h
                    </div>
                    <div className="text-gray-600 font-medium">Hours Saved/Week</div>
                  </CardContent>
                </Card>
              </div>

              {/* Charts Row */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* 5-Year Projection Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>5-Year Value Projection</CardTitle>
                    <CardDescription>Cumulative value after implementation costs</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={results?.projectionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                        <Tooltip formatter={(v: number) => formatCurrency(v)} />
                        <Line
                          type="monotone"
                          dataKey="cumulative"
                          stroke="#00D9FF"
                          strokeWidth={3}
                          dot={{ fill: '#00D9FF', strokeWidth: 2 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Annual Savings Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Annual Savings by Year</CardTitle>
                    <CardDescription>Consistent yearly savings after automation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={results?.projectionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                        <Tooltip formatter={(v: number) => formatCurrency(v)} />
                        <Bar dataKey="savings" fill="#00F5A0" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Financial Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-600">Current Annual Cost</span>
                        <span className="font-semibold text-lg">{formatCurrency(results?.currentAnnualCost || 0)}</span>
                      </div>
                      <div className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-600">Implementation Cost</span>
                        <span className="font-semibold text-lg">{formatCurrency(results?.implementationCost || 0)}</span>
                      </div>
                      <div className="flex justify-between items-center py-3 px-4 bg-accent/10 rounded-lg">
                        <span className="text-gray-700 font-medium">Annual Savings (70%)</span>
                        <span className="font-bold text-lg text-accent">{formatCurrency(results?.annualSavings || 0)}</span>
                      </div>
                      <div className="flex justify-between items-center py-3 px-4 bg-secondary/10 rounded-lg">
                        <span className="text-gray-700 font-medium">3-Year Net Value</span>
                        <span className="font-bold text-lg text-secondary">{formatCurrency(results?.threeYearValue || 0)}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center py-4 px-6 bg-gradient-to-r from-primary to-primary/90 text-white rounded-lg mt-4">
                      <span className="font-semibold text-lg">5-Year Net Value</span>
                      <span className="font-bold text-2xl">{formatCurrency(results?.fiveYearValue || 0)}</span>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mt-4">
                      <p className="text-sm text-blue-800">
                        <strong>Time Impact:</strong> You'll save approximately {Math.round(results?.annualHoursSaved || 0).toLocaleString()} hours annually,
                        equivalent to {((results?.annualHoursSaved || 0) / 2080).toFixed(1)} full-time employees.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Get Report Section */}
              {formData.email && !emailSent && (
                <Card className="border-2 border-secondary/30">
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg">Get Your Detailed PDF Report</h3>
                        <p className="text-gray-600 text-sm">
                          We'll send a comprehensive analysis to {formData.email}
                        </p>
                      </div>
                      <Button
                        variant="gradient"
                        onClick={sendResultsEmail}
                        disabled={isGeneratingPDF}
                      >
                        {isGeneratingPDF ? "Sending..." : "Email My Report"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {emailSent && (
                <Card className="border-2 border-accent bg-accent/5">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-2xl">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-accent">Report Sent!</h3>
                        <p className="text-gray-600 text-sm">
                          Check your inbox at {formData.email}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="gradient" size="lg" className="flex-1" asChild>
                  <Link href="/contact">
                    Schedule Free Consultation
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/assessment">
                    Take Automation Assessment
                  </Link>
                </Button>
                <Button variant="ghost" size="lg" onClick={resetCalculator}>
                  New Calculation
                </Button>
              </div>

              {/* Assumptions */}
              <Card className="bg-gray-50">
                <CardHeader>
                  <CardTitle className="text-base">Calculation Assumptions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Time savings from automation: 70% (industry conservative estimate)</li>
                    <li>• Base implementation: $15,000 + $5,000 per process area</li>
                    <li>• Fast-track timeline adds 20%, full support adds 30%</li>
                    <li>• Does not include ongoing maintenance (typically 10-15% annually)</li>
                    <li>• Actual results vary based on specific business conditions</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
