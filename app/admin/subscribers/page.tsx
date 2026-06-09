import { Metadata } from "next";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Subscribers — Admin" };

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric",
  }).format(new Date(date));
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    unsubscribed: "bg-gray-100 text-gray-600",
    bounced: "bg-red-100 text-red-700",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] ?? "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}

export default async function SubscribersPage() {
  let subscribers: {
    id: string;
    email: string;
    name: string | null;
    company: string | null;
    industry: string | null;
    status: string;
    source: string | null;
    subscribedAt: Date;
  }[] = [];

  let stats = { total: 0, active: 0, unsubscribed: 0 };

  try {
    const [subs, total, active, unsubscribed] = await Promise.all([
      prisma.newsletterSubscriber.findMany({
        orderBy: { subscribedAt: "desc" },
        select: {
          id: true,
          email: true,
          name: true,
          company: true,
          industry: true,
          status: true,
          source: true,
          subscribedAt: true,
        },
      }),
      prisma.newsletterSubscriber.count(),
      prisma.newsletterSubscriber.count({ where: { status: "active" } }),
      prisma.newsletterSubscriber.count({ where: { status: "unsubscribed" } }),
    ]);
    subscribers = subs;
    stats = { total, active, unsubscribed };
  } catch {
    // DB not connected
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary">Newsletter Subscribers</h1>
        <p className="text-gray-500 text-sm mt-1">The MAB Mindsphere subscriber list</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total", value: stats.total },
          { label: "Active", value: stats.active },
          { label: "Unsubscribed", value: stats.unsubscribed },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-4 pb-4">
              <div className="text-2xl font-bold text-primary">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Subscribers</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {subscribers.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No subscribers yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Email</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Name</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Company</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Industry</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Source</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Subscribed</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.map((sub) => (
                    <tr key={sub.id} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-900">{sub.email}</td>
                      <td className="px-4 py-3 text-gray-700">{sub.name || "—"}</td>
                      <td className="px-4 py-3 text-gray-700">{sub.company || "—"}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{sub.industry || "—"}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{sub.source || "direct"}</td>
                      <td className="px-4 py-3"><StatusBadge status={sub.status} /></td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(sub.subscribedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
