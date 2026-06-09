import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export const metadata: Metadata = { title: "Analytics — Admin" };

export default function AnalyticsPage() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary">Analytics</h1>
        <p className="text-gray-500 text-sm mt-1">Website performance and traffic insights</p>
      </div>

      {!gaId ? (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Connect Google Analytics</h3>
            <p className="text-gray-500 text-sm mb-4">
              Add your <code className="bg-gray-100 px-1 rounded text-xs">NEXT_PUBLIC_GA_ID</code> environment
              variable to enable Google Analytics 4 tracking.
            </p>
            <p className="text-gray-400 text-xs">
              Once configured, view detailed analytics in your{" "}
              <a
                href="https://analytics.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:underline"
              >
                Google Analytics dashboard
              </a>
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-gray-600 mb-4">
                Google Analytics is connected (ID: <code className="bg-gray-100 px-1 rounded text-xs">{gaId}</code>)
              </p>
              <Link
                href="https://analytics.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-primary/90 transition-colors"
              >
                Open Google Analytics Dashboard →
              </Link>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Page Views", "Sessions", "Bounce Rate", "Avg. Duration"].map((metric) => (
              <Card key={metric}>
                <CardContent className="pt-4 pb-4">
                  <div className="text-2xl font-bold text-gray-400">—</div>
                  <div className="text-sm text-gray-500">{metric}</div>
                  <div className="text-xs text-gray-400 mt-1">View in GA4</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
