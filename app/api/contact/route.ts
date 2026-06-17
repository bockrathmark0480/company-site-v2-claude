import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendEmail, emailTemplates } from '@/lib/email';
import prisma from '@/lib/prisma';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  company: z.string().optional(),
  role: z.string().optional(),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  servicesInterested: z.array(z.string()).optional(),
  timeline: z.string().optional(),
  budget: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = contactSchema.parse(body);

    // Save to database
    await prisma.contact.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company,
        role: validatedData.role,
        phone: validatedData.phone,
        message: validatedData.message,
        servicesInterested: validatedData.servicesInterested || [],
        timeline: validatedData.timeline,
        budget: validatedData.budget,
        source: validatedData.source,
        status: 'new',
      },
    });

    // Send confirmation email to user
    const userEmail = emailTemplates.contactConfirmation(validatedData.name);
    await sendEmail({
      to: validatedData.email,
      subject: userEmail.subject,
      html: userEmail.html,
    });

    // Send notification email to admin
    const adminEmail = emailTemplates.leadNotification({
      Name: validatedData.name,
      Email: validatedData.email,
      Company: validatedData.company || 'Not provided',
      Role: validatedData.role || 'Not provided',
      Phone: validatedData.phone || 'Not provided',
      Message: validatedData.message,
      'Services Interested': validatedData.servicesInterested?.join(', ') || 'Not specified',
      Timeline: validatedData.timeline || 'Not specified',
      Budget: validatedData.budget || 'Not specified',
      Source: validatedData.source || 'Contact form',
      'Submitted At': new Date().toISOString(),
    });

    await sendEmail({
      to: process.env.ADMIN_EMAIL || 'contact@mabaistrategies.com',
      subject: adminEmail.subject,
      html: adminEmail.html,
    });

    return NextResponse.json(
      { success: true, message: 'Contact form submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to submit contact form' },
      { status: 500 }
    );
  }
}
