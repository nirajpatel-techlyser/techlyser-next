import { databaseIssueMessage, type DatabaseIssue } from "@/lib/db-status";

export default function DatabaseNotice({
  issue,
  title,
}: {
  issue: DatabaseIssue;
  title?: string;
}) {
  const notice = (
    <p
      role="status"
      className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900"
    >
      {databaseIssueMessage(issue)}
    </p>
  );

  if (!title) return notice;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
      {notice}
    </div>
  );
}
