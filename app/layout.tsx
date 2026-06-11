import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Chatbot } from "@/components/layout/Chatbot";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | Enterprise AI Automation & Custom AI Agents`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.tagline,
  keywords: [
    "AI automation",
    "custom AI agents",
    "process automation",
    "AI consulting",
    "business automation",
    "enterprise AI",
    "workflow automation",
    "AI strategy",
    "mid-market AI",
    "AI implementation",
    "Mark Bockrath",
    "MAB AI Strategies",
  ],
  authors: [{ name: COMPANY.founder }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mabaistrategies.com",
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Enterprise AI Automation`,
    description: COMPANY.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Enterprise AI Automation`,
    description: COMPANY.tagline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: "https://mabaistrategies.com",
  logo: "https://mabaistrategies.com/logo.svg",
  description: COMPANY.tagline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gaithersburg",
    addressRegion: "MD",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: COMPANY.email,
    contactType: "customer service",
  },
  founder: {
    "@type": "Person",
    name: COMPANY.founder,
  },
  sameAs: [
    "https://linkedin.com/in/markbockrath",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "";

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {gaId && <GoogleAnalytics gaId={gaId} />}
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
