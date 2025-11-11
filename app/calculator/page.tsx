"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormData {
  // Step 1: Business Profile
  industry: string;
  companySize: string;
  annualRevenue: string;
  automationLevel: number;

  // Step 2: Process Analysis
  repetitiveTasks: string;
  avgTimePerTask: string;
  employeesDoingTasks: string;
  avgHourlyCost: string;

  // Step 3: AI Solution Scope
  processesToAutomate: string[];
  timeline: string;
  supportLevel: string;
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
};

export default function CalculatorPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showResults, setShowResults] = useState(false);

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
    // Parse inputs
    const numTasks = parseFloat(formData.repetitiveTasks) || 0;
    const timePerTask = parseFloat(formData.avgTimePerTask) || 0; // in hours
    const numEmployees = parseFloat(formData.employeesDoingTasks) || 0;
    const hourlyCost = parseFloat(formData.avgHourlyCost) || 0;

    // Current Annual Cost = (Number of repetitive tasks × Average time per task × Number of employees × Hourly rate × 52 weeks)
    const currentAnnualCost = numTasks * timePerTask * numEmployees * hourlyCost * 52;

    // Time Savings from Automation = 70% (conservative estimate)
    const timeSavingsPercentage = 0.7;

    // Annual Savings = Current Annual Cost × Time Savings Percentage
    const annualSavings = currentAnnualCost * timeSavingsPercentage;

    // Implementation Cost Estimate = Base cost ($15,000) + (Complexity factor × Number of processes × $5,000)
    const baseCost = 15000;
    const numProcesses = formData.processesToAutomate.length || 1;
    const complexityFactor = 1; // Could be adjusted based on industry/requirements
    const implementationCost = baseCost + (complexityFactor * numProcesses * 5000);

    // Payback Period (months) = Implementation Cost / (Annual Savings / 12)
    const monthlySavings = annualSavings / 12;
    const paybackPeriod = monthlySavings > 0 ? implementationCost / monthlySavings : 0;

    // 3-Year Value = (Annual Savings × 3) - Implementation Cost
    const threeYearValue = (annualSavings * 3) - implementationCost;

    // ROI % = ((3-Year Value - Implementation Cost) / Implementation Cost) × 100
    const roiPercentage = implementationCost > 0 ? ((threeYearValue) / implementationCost) * 100 : 0;

    return {
      currentAnnualCost,
      annualSavings,
      implementationCost,
      paybackPeriod,
      threeYearValue,
      roiPercentage,
    };
  };

  const results = showResults ? calculateROI() : null;

  const nextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const resetCalculator = () => {
    setStep(1);
    setFormData(initialFormData);
    setShowResults(false);
  };

  return (
    <div className="flex flex-col pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              AI ROI Calculator
            </h1>
            <p className="text-xl text-gray-200">
              Calculate the potential return on investment for AI automation in your business
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20 bg-gray-50 flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {!showResults ? (
            <>
              {/* Progress Indicator */}
              <div className="mb-12">
                <div className="flex items-center justify-between mb-4">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                          step >= s
                            ? "bg-secondary text-white"
                            : "bg-gray-300 text-gray-600"
                        }`}
                      >
                        {s}
                      </div>
                      {s < 4 && (
                        <div
                          className={`h-1 flex-1 mx-2 ${
                            step > s ? "bg-secondary" : "bg-gray-300"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-sm text-gray-600">
                  <div>Business Profile</div>
                  <div>Process Analysis</div>
                  <div>Solution Scope</div>
                  <div>Results</div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">
                    {step === 1 && "Step 1: Business Profile"}
                    {step === 2 && "Step 2: Process Analysis"}
                    {step === 3 && "Step 3: AI Solution Scope"}
                    {step === 4 && "Step 4: Review & Calculate"}
                  </CardTitle>
                  <CardDescription>
                    {step === 1 && "Tell us about your business"}
                    {step === 2 && "Analyze your current processes"}
                    {step === 3 && "Define your automation needs"}
                    {step === 4 && "Review your inputs and see results"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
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
                          <option value="">Select industry...</option>
                          <option value="healthcare">Healthcare</option>
                          <option value="telecom">Telecom</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="companySize">Company Size (employees) *</Label>
                        <Input
                          id="companySize"
                          name="companySize"
                          type="number"
                          value={formData.companySize}
                          onChange={handleChange}
                          required
                          placeholder="e.g., 50"
                        />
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
                          <option value="10m-50m">$10M - $50M</option>
                          <option value="50m+">$50M+</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label>Current Automation Level: {formData.automationLevel}%</Label>
                        <input
                          type="range"
                          name="automationLevel"
                          min="0"
                          max="100"
                          value={formData.automationLevel}
                          onChange={handleChange}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-secondary"
                        />
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>None</span>
                          <span>Highly Automated</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Process Analysis */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="repetitiveTasks">Number of Repetitive Tasks (per week) *</Label>
                        <Input
                          id="repetitiveTasks"
                          name="repetitiveTasks"
                          type="number"
                          value={formData.repetitiveTasks}
                          onChange={handleChange}
                          required
                          placeholder="e.g., 100"
                        />
                        <p className="text-xs text-gray-500">How many repetitive tasks does your team handle each week?</p>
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
                        <p className="text-xs text-gray-500">On average, how long does each task take?</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="employeesDoingTasks">Number of Employees Doing These Tasks *</Label>
                        <Input
                          id="employeesDoingTasks"
                          name="employeesDoingTasks"
                          type="number"
                          value={formData.employeesDoingTasks}
                          onChange={handleChange}
                          required
                          placeholder="e.g., 5"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="avgHourlyCost">Average Hourly Cost per Employee ($) *</Label>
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
                  )}

                  {/* Step 3: AI Solution Scope */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label>Which Processes to Automate? (select all that apply) *</Label>
                        <div className="space-y-2">
                          {["Data entry", "Customer communication", "Reporting", "Lead qualification", "Document processing", "Other"].map((process) => (
                            <label key={process} className="flex items-center gap-2 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                              <input
                                type="checkbox"
                                checked={formData.processesToAutomate.includes(process)}
                                onChange={() => handleCheckboxChange(process)}
                                className="w-5 h-5 text-secondary rounded focus:ring-secondary"
                              />
                              <span>{process}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="timeline">Implementation Timeline Preference *</Label>
                        <select
                          id="timeline"
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleChange}
                          required
                          className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                        >
                          <option value="">Select timeline...</option>
                          <option value="asap">ASAP (4-6 weeks)</option>
                          <option value="normal">Normal (8-12 weeks)</option>
                          <option value="flexible">Flexible (3-6 months)</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="supportLevel">Support Level Needed *</Label>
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
                          <option value="basic">Basic Support</option>
                          <option value="minimal">Minimal (Self-Service)</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Review */}
                  {step === 4 && (
                    <div className="space-y-4">
                      <div className="bg-gray-50 p-6 rounded-lg space-y-3">
                        <h4 className="font-semibold text-primary text-lg mb-4">Your Inputs Summary</h4>
                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Industry:</span>
                            <span className="ml-2 font-medium">{formData.industry}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Company Size:</span>
                            <span className="ml-2 font-medium">{formData.companySize} employees</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Repetitive Tasks/Week:</span>
                            <span className="ml-2 font-medium">{formData.repetitiveTasks}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Avg Time per Task:</span>
                            <span className="ml-2 font-medium">{formData.avgTimePerTask} hours</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Employees:</span>
                            <span className="ml-2 font-medium">{formData.employeesDoingTasks}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Hourly Cost:</span>
                            <span className="ml-2 font-medium">${formData.avgHourlyCost}</span>
                          </div>
                          <div className="md:col-span-2">
                            <span className="text-gray-600">Processes to Automate:</span>
                            <span className="ml-2 font-medium">{formData.processesToAutomate.join(", ")}</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-secondary/10 border border-secondary/20 p-4 rounded-lg">
                        <p className="text-sm text-gray-700">
                          Click "Calculate ROI" to see your potential savings, implementation costs, and return on investment.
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
                      >
                        Calculate ROI
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              {/* Results Display */}
              <div className="space-y-8">
                <Card className="bg-gradient-to-br from-secondary/10 to-accent/10 border-2 border-secondary/30">
                  <CardHeader>
                    <CardTitle className="text-3xl text-center">Your AI ROI Projection</CardTitle>
                    <CardDescription className="text-center text-base">
                      Based on your inputs, here's what AI automation could mean for your business
                    </CardDescription>
                  </CardHeader>
                </Card>

                {/* Key Metrics */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="border-2 border-accent">
                    <CardContent className="pt-6 text-center">
                      <div className="text-4xl font-bold text-accent mb-2">
                        ${results?.annualSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                      <div className="text-gray-600 font-medium">Annual Savings</div>
                      <div className="text-sm text-gray-500 mt-2">
                        70% of current annual cost
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-secondary">
                    <CardContent className="pt-6 text-center">
                      <div className="text-4xl font-bold text-secondary mb-2">
                        ${results?.implementationCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                      <div className="text-gray-600 font-medium">Implementation Cost</div>
                      <div className="text-sm text-gray-500 mt-2">
                        One-time investment
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-primary">
                    <CardContent className="pt-6 text-center">
                      <div className="text-4xl font-bold text-primary mb-2">
                        {results?.paybackPeriod.toFixed(1)} months
                      </div>
                      <div className="text-gray-600 font-medium">Payback Period</div>
                      <div className="text-sm text-gray-500 mt-2">
                        Time to recover investment
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* 3-Year Projection */}
                <Card>
                  <CardHeader>
                    <CardTitle>3-Year Value Projection</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-3 border-b">
                        <span className="text-gray-600">Current Annual Cost</span>
                        <span className="font-semibold text-lg">
                          ${results?.currentAnnualCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-3 border-b">
                        <span className="text-gray-600">Annual Savings (70%)</span>
                        <span className="font-semibold text-lg text-accent">
                          ${results?.annualSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-3 border-b">
                        <span className="text-gray-600">3-Year Savings</span>
                        <span className="font-semibold text-lg text-accent">
                          ${((results?.annualSavings || 0) * 3).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-3 border-b">
                        <span className="text-gray-600">Implementation Cost</span>
                        <span className="font-semibold text-lg text-red-600">
                          -${results?.implementationCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-4 bg-gradient-to-r from-secondary/10 to-accent/10 px-4 rounded-lg">
                        <span className="font-semibold text-lg">Net 3-Year Value</span>
                        <span className="font-bold text-2xl text-primary">
                          ${results?.threeYearValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-4 bg-accent/10 px-4 rounded-lg">
                        <span className="font-semibold text-lg">ROI</span>
                        <span className="font-bold text-2xl text-accent">
                          {results?.roiPercentage.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Assumptions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Calculation Assumptions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Time savings from automation: 70% (conservative estimate)</li>
                      <li>• Base implementation cost: $15,000</li>
                      <li>• Additional cost per process: $5,000</li>
                      <li>• Calculation based on 52 weeks per year</li>
                      <li>• Does not include ongoing maintenance costs (typically 10-15% annually)</li>
                      <li>• Actual results may vary based on specific business conditions</li>
                    </ul>
                  </CardContent>
                </Card>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="gradient" size="lg" className="flex-1" asChild>
                    <Link href="/contact">
                      Schedule Free Consultation →
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" onClick={resetCalculator}>
                    Start New Calculation
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
