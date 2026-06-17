import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendEmail, emailTemplates, addToSenderList } from '@/lib/email';
import prisma from '@/lib/prisma';

const newsletterSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().optional(),
  company: z.string().optional(),
  industry: z.string().optional(),
  role: z.string().optional(),
  interests: z.array(z.string()).optional(),
  source: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = newsletterSchema.parse(body);

    // Save to database
    await prisma.newsletterSubscriber.upsert({
      where: { email: validatedData.email },
      update: {
        name: validatedData.name,
        company: validatedData.company,
        industry: validatedData.industry,
        role: validatedData.role,
        interests: validatedData.interests || [],
        source: validatedData.source,
        status: 'active',
      },
      create: {
        email: validatedData.email,
        name: validatedData.name,
        company: validatedData.company,
        industry: validatedData.industry,
        role: validatedData.role,
        interests: validatedData.interests || [],
        source: validatedData.source,
        status: 'active',
      },
    });

    // Add to Sender.com list
    const senderResult = await addToSenderList(
      validatedData.email,
      validatedData.name,
      {
        company: validatedData.company || '',
        industry: validatedData.industry || '',
        role: validatedData.role || '',
        interests: validatedData.interests?.join(', ') || '',
      }
    );

    // Send welcome email
    const welcomeEmail = emailTemplates.newsletterWelcome(validatedData.name || '');
    await sendEmail({
      to: validatedData.email,
      subject: welcomeEmail.subject,
      html: welcomeEmail.html,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Successfully subscribed to The MAB Mindsphere!',
        senderResult
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Newsletter signup error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to subscribe to newsletter' },
      { status: 500 }
    );
  }
}
