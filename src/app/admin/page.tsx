import Link from "next/link";
import { BlogStatus } from "@prisma/client";
import { CheckCircle2, FileText, FilePenLine, PlusCircle, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { tryDatabase } from "@/lib/db-status";
import DatabaseNotice from "@/components/admin/DatabaseNotice";

function formatDateTime(value: Date | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(value);
}

async function loadDashboard() {
  const result = await tryDatabase("admin/dashboard", () => Promise.all([
      prisma.blog.groupBy({ by: ["status"], _count: { _all: true } }),
      prisma.blog.findMany({
        orderBy: { createdAt: "desc" },
        take: 8,
        select: { id: true, title: true, slug: true, status: true, createdAt: true },
      }),
  ]));
  if (!result.ok) {
    return { issue: result.issue, total: 0, published: 0, drafts: 0, recent: [] };
  }

  const [counts, recent] = result.data;
  const countOf = (status: BlogStatus) =>
    counts.find((row) => row.status === status)?._count._all ?? 0;
  return {
    issue: null,
    total: counts.reduce((sum, row) => sum + row._count._all, 0),
    published: countOf(BlogStatus.PUBLISHED),
    drafts: countOf(BlogStatus.DRAFT),
    recent,
  };
}

export default async function AdminDashboardPage() {
  const { issue, total, published, drafts, recent } = await loadDashboard();

  const stats = [
    {
      label: "Total Blogs",
      value: total,
      icon: FileText,
      tone: "bg-blue-50 text-primary",
      href: "/admin/blogs",
    },
    {
      label: "Published",
      value: published,
      icon: CheckCircle2,
      tone: "bg-emerald-50 text-emerald-700",
      href: "/admin/blogs?status=PUBLISHED",
    },
    {
      label: "Drafts",
      value: drafts,
      icon: FilePenLine,
      tone: "bg-amber-50 text-amber-700",
      href: "/admin/blogs?status=DRAFT",
    },
  ];

  return (
    <div className="space-y-8">
      {issue ? <DatabaseNotice issue={issue} /> : null}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-2 text-slate-600">Overview of your blog content.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <PlusCircle className="h-4 w-4" />
            New Blog
          </Link>
          <Link
            href="/admin/blogs/generate"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            <Sparkles className="h-4 w-4" />
            Create with AI
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, tone, href }) => (
          <Link
            key={label}
            href={href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary/30 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <span className={`rounded-xl p-2 ${tone}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-slate-900">{issue ? "—" : value}</p>
            <p className="mt-2 text-xs font-medium text-primary">View details →</p>
          </Link>
        ))}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Recent Posts</h2>
          <Link
            href="/admin/blogs"
            className="text-sm font-medium text-primary hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Created</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recent.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-10 text-center text-slate-500">
                    {issue
                      ? "Recent posts will appear here when the database is available."
                      : "No blogs yet. Create your first post."}
                  </td>
                </tr>
              ) : (
                recent.map((post) => (
                  <tr key={post.id} className="border-t border-slate-100">
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {post.title}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          post.status === "PUBLISHED"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      {formatDateTime(post.createdAt)}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-3">
                        <Link
                          href={`/admin/blogs/${post.id}/edit`}
                          className="font-medium text-primary hover:underline"
                        >
                          Edit
                        </Link>
                        <Link
                          href={`/${post.slug}`}
                          target="_blank"
                          className="font-medium text-slate-600 hover:underline"
                        >
                          Preview
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
