import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Chatbot } from "@/components/layout/Chatbot";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | Enterprise AI Automation for Healthcare & Telecom`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.tagline,
  keywords: [
    "AI automation",
    "healthcare AI",
    "telecom AI",
    "custom AI agents",
    "process automation",
    "AI consulting",
    "business automation",
    "enterprise AI",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
