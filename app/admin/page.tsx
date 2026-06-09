import { Metadata } from "next";
import { Suspense } from "react";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, MessageSquare, Mail, TrendingUp, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

async function getDashboardStats() {
  try {
    const [
      totalLeads,
      newLeads,
      totalContacts,
      totalSubscribers,
      activeSubscribers,
      recentLeads,
      recentContacts,
    ] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: "new" } }),
      prisma.contact.count(),
      prisma.newsletterSubscriber.count(),
      prisma.newsletterSubscriber.count({ where: { status: "active" } }),
      prisma.lead.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, company: true, status: true, createdAt: true, source: true },
      }),
      prisma.contact.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, company: true, status: true, createdAt: true },
      }),
    ]);

    return {
      totalLeads,
      newLeads,
      totalContacts,
      totalSubscribers,
      activeSubscribers,
      recentLeads,
      recentContacts,
    };
  } catch {
    return null;
  }
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
            {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
          </div>
          <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(
    new Date(date)
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    new: "bg-blue-100 text-blue-700",
    contacted: "bg-yellow-100 text-yellow-700",
    qualified: "bg-purple-100 text-purple-700",
    meeting_scheduled: "bg-indigo-100 text-indigo-700",
    proposal_sent: "bg-orange-100 text-orange-700",
    won: "bg-green-100 text-green-700",
    lost: "bg-red-100 text-red-700",
    converted: "bg-green-100 text-green-700",
    closed: "bg-gray-100 text-gray-700",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] ?? "bg-gray-100 text-gray-700"}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  if (!stats) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-primary mb-2">Dashboard</h1>
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg p-4 text-sm">
          Database not connected. Configure <code>POSTGRES_PRISMA_URL</code> to view live data.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Overview of your business activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Leads"
          value={stats.totalLeads}
          subtitle={`${stats.newLeads} new`}
          icon={TrendingUp}
          color="bg-primary"
        />
        <StatCard
          title="Contacts"
          value={stats.totalContacts}
          subtitle="form submissions"
          icon={MessageSquare}
          color="bg-secondary"
        />
        <StatCard
          title="Subscribers"
          value={stats.activeSubscribers}
          subtitle={`${stats.totalSubscribers} total`}
          icon={Mail}
          color="bg-accent"
        />
        <StatCard
          title="New Leads"
          value={stats.newLeads}
          subtitle="need follow-up"
          icon={Clock}
          color="bg-orange-500"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base">Recent Leads</CardTitle>
            <Link href="/admin/leads" className="text-xs text-secondary hover:underline">
              View all →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.recentLeads.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">No leads yet</p>
            ) : (
              stats.recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                    <div className="text-xs text-gray-500">
                      {lead.company || "—"} · {lead.source || "direct"}
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <StatusBadge status={lead.status} />
                    <div className="text-xs text-gray-400">{formatDate(lead.createdAt)}</div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent Contacts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base">Recent Contacts</CardTitle>
            <Link href="/admin/contacts" className="text-xs text-secondary hover:underline">
              View all →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.recentContacts.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">No contacts yet</p>
            ) : (
              stats.recentContacts.map((contact) => (
                <div key={contact.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{contact.name}</div>
                    <div className="text-xs text-gray-500">{contact.company || "—"}</div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <StatusBadge status={contact.status} />
                    <div className="text-xs text-gray-400">{formatDate(contact.createdAt)}</div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "View Leads", href: "/admin/leads", icon: Users },
              { label: "View Contacts", href: "/admin/contacts", icon: MessageSquare },
              { label: "Newsletter Subscribers", href: "/admin/subscribers", icon: Mail },
              { label: "GEM Library", href: "/admin/tools", icon: CheckCircle },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex flex-col items-center gap-2 p-4 bg-gray-50 hover:bg-primary/5 rounded-xl transition-colors text-center group"
                >
                  <Icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                  <span className="text-xs font-medium text-gray-700">{action.label}</span>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
