"use client";

import { useEffect } from "react";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[admin-error]", error);
  }, [error]);

  return (
    <div className="admin-shell mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Admin
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-900">
        This admin page could not load
      </h1>
      <p className="mt-3 text-slate-600">
        Blogs, analytics, and other admin tools need the database. If the
        database is waking up or unreachable, wait a minute and try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
