import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "MAB AI Strategies Privacy Policy - How we collect, use, and protect your information.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col pt-20 min-h-screen">
      <section className="py-16 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-200">Last updated: January 1, 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
          <div className="space-y-10 text-gray-700">

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">1. Introduction</h2>
              <p>
                MAB AI Strategies LLC ("we," "our," or "us") is committed to protecting your privacy.
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information
                when you visit our website <strong>mabaistrategies.com</strong> or use our services.
              </p>
              <p className="mt-3">
                By accessing or using our website, you agree to the collection and use of information
                in accordance with this policy. If you disagree with any part of this policy, please
                discontinue use of our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">2. Information We Collect</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Information You Provide</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Contact information:</strong> Name, email address, phone number, company name, and job title when you fill out contact forms or request consultations.</li>
                <li><strong>Assessment data:</strong> Responses to our AI Automation Maturity Assessment quiz.</li>
                <li><strong>Newsletter subscriptions:</strong> Email address and preferences when you subscribe to The MAB Mindsphere newsletter.</li>
                <li><strong>ROI Calculator inputs:</strong> Business data you enter to calculate potential ROI (this is processed client-side and not stored without your consent).</li>
                <li><strong>Communications:</strong> Any messages or inquiries you send us.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Automatically Collected Information</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Log data:</strong> IP address, browser type, pages visited, time and date of visits, and referring URLs.</li>
                <li><strong>Cookies:</strong> We use cookies to enhance your browsing experience. See Section 7 for details.</li>
                <li><strong>Analytics:</strong> Aggregated usage statistics through Google Analytics 4.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">3. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>Respond to your inquiries and provide requested services</li>
                <li>Send you assessment results and personalized recommendations</li>
                <li>Deliver The MAB Mindsphere newsletter (with your explicit consent)</li>
                <li>Schedule consultations and follow up on business opportunities</li>
                <li>Improve our website and services</li>
                <li>Analyze usage trends and optimize user experience</li>
                <li>Comply with legal obligations</li>
                <li>Prevent fraud and protect against security threats</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">4. Information Sharing</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li><strong>Service providers:</strong> Third-party vendors who assist in operating our website, including email service providers (Sender.com), database hosting (Vercel), and analytics (Google).</li>
                <li><strong>Legal requirements:</strong> If required by law, court order, or governmental authority.</li>
                <li><strong>Business transfers:</strong> In connection with a merger, acquisition, or sale of assets, with appropriate confidentiality protections.</li>
                <li><strong>With your consent:</strong> For any other purpose with your explicit permission.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">5. Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your information, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>SSL/TLS encryption for all data transmission</li>
                <li>Secure database storage with Vercel Postgres</li>
                <li>Access controls limiting who can access personal data</li>
                <li>Regular security reviews and updates</li>
              </ul>
              <p className="mt-3">
                However, no method of transmission over the Internet or electronic storage is 100% secure.
                While we strive to use commercially acceptable means to protect your information, we cannot
                guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">6. Your Rights</h2>
              <p>Depending on your location, you may have the following rights regarding your personal information:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li><strong>Access:</strong> Request a copy of the personal information we hold about you.</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information.</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information, subject to certain exceptions.</li>
                <li><strong>Opt-out:</strong> Unsubscribe from marketing emails at any time by clicking the unsubscribe link or contacting us.</li>
                <li><strong>Data portability:</strong> Request a machine-readable copy of your data.</li>
              </ul>
              <p className="mt-3">
                To exercise any of these rights, contact us at{" "}
                <a href="mailto:privacy@mabaistrategies.com" className="text-secondary hover:underline">
                  privacy@mabaistrategies.com
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">7. Cookies</h2>
              <p>We use the following types of cookies:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li><strong>Essential cookies:</strong> Required for the website to function properly.</li>
                <li><strong>Analytics cookies:</strong> Help us understand how visitors use our website (Google Analytics 4).</li>
                <li><strong>Preference cookies:</strong> Remember your settings and preferences.</li>
              </ul>
              <p className="mt-3">
                You can control cookie settings through your browser. Note that disabling certain cookies
                may affect website functionality.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">8. Third-Party Services</h2>
              <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites. We encourage you to review the privacy policies of any third-party sites you visit.</p>
              <p className="mt-3">We use the following third-party services:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li><strong>Vercel:</strong> Website hosting and database storage</li>
                <li><strong>Sender.com:</strong> Email and newsletter delivery</li>
                <li><strong>Google Analytics:</strong> Website analytics</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">9. Children&apos;s Privacy</h2>
              <p>
                Our website is not directed to children under 13 years of age. We do not knowingly collect
                personal information from children under 13. If you believe we have collected information
                from a child under 13, please contact us immediately.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy periodically. We will notify you of material changes by
                posting the new policy on this page with an updated "Last updated" date. We encourage you
                to review this policy periodically.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">11. Contact Us</h2>
              <p>If you have questions about this Privacy Policy, please contact us:</p>
              <div className="mt-3 space-y-1">
                <p><strong>MAB AI Strategies LLC</strong></p>
                <p>Gaithersburg, MD</p>
                <p>
                  Email:{" "}
                  <a href="mailto:privacy@mabaistrategies.com" className="text-secondary hover:underline">
                    privacy@mabaistrategies.com
                  </a>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-8 bg-gray-50 border-t">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-4 text-sm text-gray-600">
          <Link href="/terms" className="hover:text-secondary transition-colors">Terms of Service</Link>
          <Link href="/" className="hover:text-secondary transition-colors">Back to Home</Link>
        </div>
      </section>
    </div>
  );
}
