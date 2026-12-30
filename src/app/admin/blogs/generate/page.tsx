import Link from "next/link";
import { hasLlmProvider } from "@/ai/writer/config";
import GenerateBlogForm from "@/components/admin/forms/GenerateBlogForm";

export default function GenerateBlogPage() {
  const ready = hasLlmProvider();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Create Blog with AI
        </h1>
        <p className="mt-2 text-slate-600">
          Enter a topic, keywords, or both. One blog is written each time you
          click Create blog.
        </p>
      </div>

      {ready ? null : (
        <p role="alert" className="max-w-2xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          AI writing is not set up. Add GEMINI_API_KEY to the environment
          variables and restart the site.
        </p>
      )}

      <GenerateBlogForm disabled={!ready} />

      <p className="text-sm text-slate-600">
        Prefer to write it yourself?{" "}
        <Link href="/admin/blogs/new" className="font-medium text-primary hover:underline">
          Open the blank editor
        </Link>
      </p>
    </div>
  );
}
