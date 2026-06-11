import { Metadata } from "next";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export const metadata: Metadata = { title: "GEM Library — Admin" };

export default async function AdminToolsPage() {
  let tools: {
    id: string;
    name: string;
    category: string;
    type: string;
    published: boolean;
    featured: boolean;
    views: number;
    demoRequests: number;
    createdAt: Date;
  }[] = [];

  try {
    tools = await prisma.tool.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        category: true,
        type: true,
        published: true,
        featured: true,
        views: true,
        demoRequests: true,
        createdAt: true,
      },
    });
  } catch {
    // DB not connected
  }

  const published = tools.filter((t) => t.published).length;
  const featured = tools.filter((t) => t.featured).length;
  const totalViews = tools.reduce((sum, t) => sum + t.views, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">GEM Library</h1>
          <p className="text-gray-500 text-sm mt-1">Manage AI tools and automation solutions</p>
        </div>
        <Link
          href="/tools"
          target="_blank"
          className="text-sm text-secondary hover:underline"
        >
          View public page →
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Tools", value: tools.length },
          { label: "Published", value: published },
          { label: "Total Views", value: totalViews.toLocaleString() },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-4 pb-4">
              <div className="text-2xl font-bold text-primary">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {tools.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            <p className="mb-2">No tools in the database yet.</p>
            <p className="text-sm">Tools are currently loaded from <code className="bg-gray-100 px-1 rounded">lib/constants.ts</code>. Connect your database to manage them here.</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">All Tools ({tools.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Name</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Category</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Type</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Views</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Demo Requests</th>
                  </tr>
                </thead>
                <tbody>
                  {tools.map((tool) => (
                    <tr key={tool.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">{tool.name}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{tool.category}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{tool.type}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${tool.published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                          {tool.published ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{tool.views}</td>
                      <td className="px-4 py-3 text-gray-600">{tool.demoRequests}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
