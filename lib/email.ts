import nodemailer from 'nodemailer';

// Sender.com SMTP configuration
const transporter = nodemailer.createTransport({
  host: 'smtp.sender.net',
  port: 587,
  secure: false,
  auth: {
    user: process.env.SENDER_SMTP_USER || '',
    pass: process.env.SENDER_SMTP_PASS || '',
  },
});

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(options: EmailOptions) {
  const { to, subject, html, text } = options;

  try {
    const info = await transporter.sendMail({
      from: `"${process.env.SENDER_FROM_NAME || 'MAB AI Strategies'}" <${process.env.SENDER_FROM_EMAIL || 'contact@mabaistrategies.com'}>`,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ''),
    });

    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error };
  }
}

// Email templates
export const emailTemplates = {
  contactConfirmation: (name: string) => ({
    subject: 'Thank you for contacting MAB AI Strategies',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0A2463 0%, #1a3a8a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">MAB AI Strategies</h1>
            <p style="color: #00D9FF; margin: 10px 0 0 0;">Transform Your Business with AI-Powered Automation</p>
          </div>

          <div style="background: #fff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
            <h2 style="color: #0A2463; margin-top: 0;">Thank you, ${name}!</h2>

            <p>We've received your message and appreciate you reaching out to MAB AI Strategies.</p>

            <p>Here's what happens next:</p>
            <ul style="color: #555;">
              <li>Our team will review your inquiry within 24 hours</li>
              <li>You'll receive a personalized response addressing your specific needs</li>
              <li>If applicable, we'll schedule a complimentary consultation call</li>
            </ul>

            <p>In the meantime, feel free to explore our resources:</p>

            <div style="text-align: center; margin: 30px 0;">
              <a href="https://mabaistrategies.com/calculator" style="display: inline-block; background: linear-gradient(135deg, #00D9FF 0%, #00F5A0 100%); color: #0A2463; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 5px;">ROI Calculator</a>
              <a href="https://mabaistrategies.com/assessment" style="display: inline-block; background: #0A2463; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 5px;">Free Assessment</a>
            </div>

            <p style="color: #666; font-size: 14px;">
              Best regards,<br>
              <strong>Mark Bockrath</strong><br>
              Founder & CEO, MAB AI Strategies LLC<br>
              Gaithersburg, MD
            </p>
          </div>

          <div style="background: #f5f5f5; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px; color: #666;">
            <p style="margin: 0;">&copy; ${new Date().getFullYear()} MAB AI Strategies LLC. All rights reserved.</p>
            <p style="margin: 10px 0 0 0;">
              <a href="https://mabaistrategies.com" style="color: #0A2463;">Website</a> |
              <a href="https://linkedin.com/in/markbockrath" style="color: #0A2463;">LinkedIn</a>
            </p>
          </div>
        </body>
      </html>
    `,
  }),

  newsletterWelcome: (name: string) => ({
    subject: 'Welcome to The MAB Mindsphere!',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0A2463 0%, #1a3a8a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">The MAB Mindsphere</h1>
            <p style="color: #00F5A0; margin: 10px 0 0 0;">AI Insights for Business Leaders</p>
          </div>

          <div style="background: #fff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
            <h2 style="color: #0A2463; margin-top: 0;">Welcome${name ? `, ${name}` : ''}!</h2>

            <p>You're now part of The MAB Mindsphere - a community of forward-thinking business leaders exploring the potential of AI automation.</p>

            <p><strong>What you'll receive:</strong></p>
            <ul style="color: #555;">
              <li><strong>AI Industry Trends</strong> - Stay ahead of the curve with the latest developments</li>
              <li><strong>Automation Strategies</strong> - Practical tactics you can implement today</li>
              <li><strong>ROI Case Studies</strong> - Real results from real implementations</li>
              <li><strong>Tool Spotlights</strong> - Deep dives into our GEM Library</li>
              <li><strong>Competitive Intelligence</strong> - Know what your competitors are doing with AI</li>
            </ul>

            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0; color: #0A2463; font-weight: bold;">Exclusive Subscriber Benefit</p>
              <p style="margin: 10px 0 0 0; color: #555;">As a Mindsphere subscriber, you get priority access to new tools, early notification of webinars, and exclusive content not available on the website.</p>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="https://mabaistrategies.com/tools" style="display: inline-block; background: linear-gradient(135deg, #00D9FF 0%, #00F5A0 100%); color: #0A2463; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;">Explore Our GEM Library</a>
            </div>

            <p style="color: #666; font-size: 14px;">
              Looking forward to helping you transform your business,<br>
              <strong>Mark Bockrath</strong><br>
              Founder & CEO, MAB AI Strategies LLC
            </p>
          </div>

          <div style="background: #f5f5f5; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px; color: #666;">
            <p style="margin: 0;">&copy; ${new Date().getFullYear()} MAB AI Strategies LLC. All rights reserved.</p>
            <p style="margin: 10px 0 0 0;">
              <a href="https://mabaistrategies.com/mindsphere/unsubscribe" style="color: #666;">Unsubscribe</a> |
              <a href="https://mabaistrategies.com/mindsphere/preferences" style="color: #666;">Email Preferences</a>
            </p>
          </div>
        </body>
      </html>
    `,
  }),

  assessmentResults: (name: string, score: number, recommendations: string[]) => ({
    subject: `Your AI Automation Maturity Score: ${score}/100`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0A2463 0%, #1a3a8a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">Your Assessment Results</h1>
            <p style="color: #00D9FF; margin: 10px 0 0 0;">AI Automation Maturity Score</p>
          </div>

          <div style="background: #fff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
            <h2 style="color: #0A2463; margin-top: 0;">Hi${name ? ` ${name}` : ''},</h2>

            <p>Thank you for completing the AI Automation Maturity Assessment. Here are your results:</p>

            <div style="text-align: center; margin: 30px 0;">
              <div style="display: inline-block; width: 150px; height: 150px; border-radius: 50%; background: linear-gradient(135deg, ${score >= 70 ? '#00F5A0' : score >= 40 ? '#FFD700' : '#FF6B35'} 0%, ${score >= 70 ? '#00D9FF' : score >= 40 ? '#FFA500' : '#FF4444'} 100%); line-height: 150px; color: #fff; font-size: 48px; font-weight: bold;">
                ${score}
              </div>
              <p style="font-size: 18px; color: #666; margin-top: 15px;">out of 100</p>
              <p style="font-size: 16px; color: #0A2463; font-weight: bold;">
                ${score >= 70 ? 'Advanced - Ready for AI Optimization' : score >= 40 ? 'Intermediate - Strong Foundation' : 'Early Stage - High Growth Potential'}
              </p>
            </div>

            <h3 style="color: #0A2463;">Your Personalized Recommendations:</h3>
            <ul style="color: #555;">
              ${recommendations.map(rec => `<li style="margin-bottom: 10px;">${rec}</li>`).join('')}
            </ul>

            <div style="background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #00D9FF;">
              <p style="margin: 0; color: #0A2463; font-weight: bold;">Ready to accelerate your AI journey?</p>
              <p style="margin: 10px 0 0 0; color: #555;">Schedule a complimentary 30-minute consultation to discuss your specific opportunities and create a customized roadmap.</p>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="https://mabaistrategies.com/contact" style="display: inline-block; background: linear-gradient(135deg, #00D9FF 0%, #00F5A0 100%); color: #0A2463; padding: 14px 28px; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">Schedule Free Consultation</a>
            </div>

            <p style="color: #666; font-size: 14px;">
              Looking forward to helping you transform your business,<br>
              <strong>Mark Bockrath</strong><br>
              Founder & CEO, MAB AI Strategies LLC
            </p>
          </div>

          <div style="background: #f5f5f5; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px; color: #666;">
            <p style="margin: 0;">&copy; ${new Date().getFullYear()} MAB AI Strategies LLC. All rights reserved.</p>
          </div>
        </body>
      </html>
    `,
  }),

  leadNotification: (leadData: Record<string, unknown>) => ({
    subject: `New Lead: ${leadData.name} - ${leadData.company || 'No company'}`,
    html: `
      <!DOCTYPE html>
      <html>
        <body style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #0A2463;">New Lead Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            ${Object.entries(leadData).map(([key, value]) => `
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; width: 30%;">${key}</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${value}</td>
              </tr>
            `).join('')}
          </table>
          <p style="margin-top: 20px;">
            <a href="https://mabaistrategies.com/admin/leads" style="background: #0A2463; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View in Dashboard</a>
          </p>
        </body>
      </html>
    `,
  }),
};

// Sender.com API integration for newsletter management
export async function addToSenderList(email: string, name?: string, fields?: Record<string, string>) {
  const apiKey = process.env.SENDER_API_KEY;
  if (!apiKey) {
    console.warn('Sender.com API key not configured');
    return { success: false, error: 'API key not configured' };
  }

  try {
    const response = await fetch('https://api.sender.net/v2/subscribers', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        email,
        firstname: name?.split(' ')[0] || '',
        lastname: name?.split(' ').slice(1).join(' ') || '',
        groups: [process.env.SENDER_GROUP_ID || 'newsletter'],
        fields: fields || {},
      }),
    });

    const data = await response.json();
    return { success: response.ok, data };
  } catch (error) {
    console.error('Sender.com API error:', error);
    return { success: false, error };
  }
}
