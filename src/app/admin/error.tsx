"use client";

export default function AdminError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div className="admin-shell mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Admin
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-900">
        This admin page could not load
      </h1>
      <p className="mt-3 text-slate-600">
        Something went wrong while loading this page. Please try again in a
        minute.
      </p>
      <button
        type="button"
        onClick={() => unstable_retry()}
        className="mt-8 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
