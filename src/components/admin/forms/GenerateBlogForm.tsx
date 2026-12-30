"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles } from "lucide-react";

const fieldClass =
  "mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 disabled:bg-slate-50";

export default function GenerateBlogForm({ disabled = false }: { disabled?: boolean }) {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [publish, setPublish] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    if (topic.trim().length < 3 && keywords.trim().length < 2) {
      setError("Enter a topic or at least one keyword.");
      return;
    }

    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/admin/blogs/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, keywords, publish }),
      });
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
        blog?: { id: string };
      } | null;

      if (!response.ok || !data?.success || !data.blog) {
        setError(
          data?.error ||
            (response.status === 504
              ? "Writing took too long. Check the Blogs list before trying again."
              : "Blog creation failed. Please try again."),
        );
        setPending(false);
        return;
      }

      router.push(`/admin/blogs/${data.blog.id}/edit`);
    } catch {
      setError("Could not reach the server. Please try again.");
      setPending(false);
    }
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label htmlFor="generate-topic" className="text-sm font-medium text-slate-800">
          Topic
        </label>
        <input
          id="generate-topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          maxLength={200}
          disabled={pending || disabled}
          placeholder="e.g. How much does a business website cost in India?"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="generate-keywords" className="text-sm font-medium text-slate-800">
          Keywords
        </label>
        <textarea
          id="generate-keywords"
          value={keywords}
          onChange={(event) => setKeywords(event.target.value)}
          rows={3}
          maxLength={1000}
          disabled={pending || disabled}
          aria-describedby="generate-keywords-help"
          placeholder="e.g. website cost in india, small business website price"
          className={fieldClass}
        />
        <p id="generate-keywords-help" className="mt-1 text-xs text-slate-500">
          Separate with commas, up to 10. The first one is the main keyword.
        </p>
      </div>

      <label className="flex items-start gap-3 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={publish}
          onChange={(event) => setPublish(event.target.checked)}
          disabled={pending || disabled}
          className="mt-0.5 h-4 w-4 accent-primary"
        />
        <span>
          Publish immediately
          <span className="block text-xs text-slate-500">
            Leave unticked to save as a draft and review it first.
          </span>
        </span>
      </label>

      {error ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending || disabled}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-60"
        >
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {pending ? "Creating blog…" : "Create blog"}
        </button>
        <p aria-live="polite" className="text-sm text-slate-500">
          {pending ? "This usually takes 1–3 minutes. Keep this page open." : ""}
        </p>
      </div>
    </form>
  );
}
