import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendEmail, emailTemplates, addToSenderList } from '@/lib/email';
import prisma from '@/lib/prisma';

const assessmentSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().optional(),
  company: z.string().optional(),
  industry: z.string().optional(),
  companySize: z.string().optional(),
  responses: z.record(z.string(), z.number()),
});

// Calculate maturity score and generate recommendations
function calculateResults(responses: Record<string, number>) {
  const values = Object.values(responses);
  const totalScore = values.reduce((sum, val) => sum + val, 0);
  const maxPossible = values.length * 4; // 4 is max value per question
  const percentageScore = Math.round((totalScore / maxPossible) * 100);

  const recommendations: string[] = [];

  // Generate recommendations based on specific responses
  if (responses['1'] && responses['1'] >= 3) {
    recommendations.push('Quick Win: Start with email triage automation to immediately reduce time spent on repetitive tasks.');
  }

  if (responses['2'] && responses['2'] <= 2) {
    recommendations.push('Foundation: Implement basic workflow automation using Make.com or Zapier to connect your existing tools.');
  }

  if (responses['4'] && responses['4'] <= 2) {
    recommendations.push('Customer Experience: Deploy an AI chatbot for FAQs to improve response times and customer satisfaction.');
  }

  if (responses['6'] && responses['6'] <= 2) {
    recommendations.push('Integration Priority: Focus on connecting your CRM with other systems to eliminate data silos.');
  }

  if (responses['7'] && responses['7'] <= 2) {
    recommendations.push('Sales Efficiency: Implement lead scoring automation to prioritize high-value opportunities.');
  }

  if (responses['8'] && responses['8'] <= 2) {
    recommendations.push('Document Processing: Introduce AI-powered document extraction to reduce manual data entry by 75%+.');
  }

  // Add strategic recommendations based on overall score
  if (percentageScore < 40) {
    recommendations.push('Strategic: Start with a pilot project in one department to demonstrate ROI before scaling.');
    recommendations.push('Change Management: Invest in team training to build AI comfort and adoption.');
  } else if (percentageScore < 70) {
    recommendations.push('Optimization: Your foundation is solid - focus on advanced AI agents for complex decision-making.');
    recommendations.push('Scale: Look at cross-departmental automation opportunities for maximum impact.');
  } else {
    recommendations.push('Innovation: Explore multi-agent AI systems for sophisticated workflow orchestration.');
    recommendations.push('Competitive Edge: Consider proprietary AI solutions for unique business advantages.');
  }

  return {
    score: percentageScore,
    recommendations: recommendations.slice(0, 5), // Limit to 5 recommendations
    level: percentageScore >= 70 ? 'Advanced' : percentageScore >= 40 ? 'Intermediate' : 'Early Stage',
    estimatedSavings: calculateEstimatedSavings(responses),
  };
}

function calculateEstimatedSavings(responses: Record<string, number>): string {
  // Rough estimation based on company size and current automation level
  const companySize = responses['12'] || 2;
  const automationLevel = responses['2'] || 1;
  const manualTaskHours = responses['1'] || 2;

  const baseMultiplier = [0, 50000, 150000, 350000, 750000][companySize] || 150000;
  const automationPotential = (5 - automationLevel) * 0.15; // Higher potential if less automated
  const taskMultiplier = manualTaskHours * 0.1;

  const estimatedAnnualSavings = Math.round(baseMultiplier * automationPotential * (1 + taskMultiplier));

  if (estimatedAnnualSavings < 50000) return '$25,000 - $75,000';
  if (estimatedAnnualSavings < 150000) return '$75,000 - $200,000';
  if (estimatedAnnualSavings < 350000) return '$200,000 - $500,000';
  return '$500,000 - $1,000,000+';
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = assessmentSchema.parse(body);

    // Calculate results
    const results = calculateResults(validatedData.responses);

    // Save to database
    await prisma.assessment.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        company: validatedData.company,
        industry: validatedData.industry,
        companySize: validatedData.companySize,
        responses: validatedData.responses as Record<string, unknown>,
        maturityScore: results.score,
        recommendations: results.recommendations as Record<string, unknown>,
        estimatedSavings: results.estimatedSavings,
        reportSent: true,
      },
    });

    // Add to newsletter list (opt-in for assessment results)
    await addToSenderList(
      validatedData.email,
      validatedData.name,
      {
        company: validatedData.company || '',
        industry: validatedData.industry || '',
        assessment_score: results.score.toString(),
        assessment_level: results.level,
        source: 'assessment',
      }
    );

    // Send results email
    const resultsEmail = emailTemplates.assessmentResults(
      validatedData.name || '',
      results.score,
      results.recommendations
    );

    await sendEmail({
      to: validatedData.email,
      subject: resultsEmail.subject,
      html: resultsEmail.html,
    });

    // Send notification to admin
    const adminEmail = emailTemplates.leadNotification({
      Type: 'Assessment Completion',
      Name: validatedData.name || 'Not provided',
      Email: validatedData.email,
      Company: validatedData.company || 'Not provided',
      Industry: validatedData.industry || 'Not provided',
      'Company Size': validatedData.companySize || 'Not provided',
      'Maturity Score': `${results.score}/100 (${results.level})`,
      'Estimated Savings': results.estimatedSavings,
      'Submitted At': new Date().toISOString(),
    });

    await sendEmail({
      to: process.env.ADMIN_EMAIL || 'contact@mabaistrategies.com',
      subject: adminEmail.subject,
      html: adminEmail.html,
    });

    return NextResponse.json(
      {
        success: true,
        results,
        message: 'Assessment completed successfully!'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Assessment error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to process assessment' },
      { status: 500 }
    );
  }
}
