import { Metadata } from "next";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Leads — Admin" };

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric",
  }).format(new Date(date));
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    new: "bg-blue-100 text-blue-700",
    qualified: "bg-purple-100 text-purple-700",
    meeting_scheduled: "bg-indigo-100 text-indigo-700",
    proposal_sent: "bg-orange-100 text-orange-700",
    won: "bg-green-100 text-green-700",
    lost: "bg-red-100 text-red-700",
    contacted: "bg-yellow-100 text-yellow-700",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] ?? "bg-gray-100 text-gray-700"}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    high: "bg-red-100 text-red-700",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-gray-100 text-gray-600",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[priority] ?? "bg-gray-100 text-gray-700"}`}>
      {priority}
    </span>
  );
}

export default async function LeadsPage() {
  let leads: {
    id: string;
    name: string;
    email: string;
    company: string | null;
    phone: string | null;
    industry: string | null;
    status: string;
    priority: string;
    source: string | null;
    budget: string | null;
    createdAt: Date;
  }[] = [];

  try {
    leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        company: true,
        phone: true,
        industry: true,
        status: true,
        priority: true,
        source: true,
        budget: true,
        createdAt: true,
      },
    });
  } catch {
    // DB not connected
  }

  const byStatus = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.status] = (acc[l.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary">Leads</h1>
        <p className="text-gray-500 text-sm mt-1">{leads.length} total leads</p>
      </div>

      {/* Status summary */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(byStatus).map(([status, count]) => (
          <div key={status} className="bg-white rounded-lg px-4 py-2 shadow-sm border text-sm">
            <span className="font-semibold">{count}</span>{" "}
            <span className="text-gray-600">{status.replace(/_/g, " ")}</span>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Leads</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {leads.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No leads yet. They&apos;ll appear here when someone submits the contact or calculator form.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Name</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Company</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Industry</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Source</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Priority</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{lead.name}</div>
                        <div className="text-xs text-gray-500">{lead.email}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{lead.company || "—"}</td>
                      <td className="px-4 py-3 text-gray-700">{lead.industry || "—"}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{lead.source || "direct"}</td>
                      <td className="px-4 py-3"><StatusBadge status={lead.status} /></td>
                      <td className="px-4 py-3"><PriorityBadge priority={lead.priority} /></td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(lead.createdAt)}</td>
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
