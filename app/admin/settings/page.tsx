import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Settings — Admin" };

const ENV_VARS = [
  { key: "POSTGRES_PRISMA_URL", label: "Database (pooled)", description: "Vercel Postgres connection with pooling" },
  { key: "POSTGRES_URL_NON_POOLING", label: "Database (direct)", description: "Direct Vercel Postgres connection" },
  { key: "NEXTAUTH_SECRET", label: "NextAuth Secret", description: "32+ character random string for session signing" },
  { key: "ADMIN_EMAIL", label: "Admin Email", description: "Email address for admin login" },
  { key: "ADMIN_PASSWORD", label: "Admin Password", description: "Password for admin login" },
  { key: "SENDER_SMTP_USER", label: "Sender.com SMTP User", description: "Sender.com SMTP username" },
  { key: "SENDER_SMTP_PASS", label: "Sender.com SMTP Pass", description: "Sender.com SMTP password" },
  { key: "SENDER_API_KEY", label: "Sender.com API Key", description: "API key for subscriber management" },
  { key: "SENDER_GROUP_ID", label: "Sender.com Group ID", description: "Newsletter subscriber group ID" },
  { key: "SENDER_FROM_EMAIL", label: "From Email", description: "Sender email address" },
  { key: "ADMIN_EMAIL", label: "Notification Email", description: "Receives new lead/contact notifications" },
  { key: "NEXT_PUBLIC_GA_ID", label: "Google Analytics ID", description: "GA4 measurement ID (G-XXXXXXXX)" },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary">Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Configuration and environment variables</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Required Environment Variables</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">
            Configure these in your Vercel project settings under{" "}
            <strong>Settings → Environment Variables</strong>, or in your local <code className="bg-gray-100 px-1 rounded">.env.local</code> file.
          </p>
          <div className="space-y-3">
            {ENV_VARS.map((env) => {
              const isSet = typeof process.env[env.key] !== "undefined";
              return (
                <div key={env.key + env.label} className="flex items-start justify-between py-3 border-b last:border-0">
                  <div>
                    <code className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-800">{env.key}</code>
                    <div className="text-sm font-medium text-gray-700 mt-1">{env.label}</div>
                    <div className="text-xs text-gray-500">{env.description}</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 mt-1 ${isSet ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {isSet ? "Set" : "Missing"}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Database Setup</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-gray-600 space-y-3">
          <p>After configuring environment variables, run the Prisma migrations:</p>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto">
            {`# Generate Prisma client
npx prisma generate

# Push schema to database (development)
npx prisma db push

# Or run migrations (production)
npx prisma migrate deploy`}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
