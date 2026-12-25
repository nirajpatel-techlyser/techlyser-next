"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { trackConversion } from "@/lib/track-conversion";

export default function HeroAuditSearch() {
  const router = useRouter();
  const [url, setUrl] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;
    trackConversion("audit_request", { source: "homepage_hero" });
    router.push(
      `/website-growth-audit?url=${encodeURIComponent(trimmed)}`,
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-xl flex-col gap-2 rounded-[28px] border border-white/10 bg-white/[0.04] p-1.5 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.8)] backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
    >
      <label className="sr-only" htmlFor="hero-audit-url">
        Website URL
      </label>
      <input
        id="hero-audit-url"
        type="text"
        required
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        placeholder="Enter your website URL"
        className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40"
        autoComplete="url"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden />
        GET FREE AUDIT
      </button>
    </form>
  );
}
