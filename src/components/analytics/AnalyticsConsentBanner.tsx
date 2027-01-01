"use client";

import { useSyncExternalStore } from "react";
import { readGaConsent, setGaConsent } from "@/lib/ga";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("techlyser-ga-consent", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("techlyser-ga-consent", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export default function AnalyticsConsentBanner() {
  const consent = useSyncExternalStore(subscribe, readGaConsent, () => "granted");

  if (consent !== null) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-24 z-40 px-4 md:bottom-6"
      role="dialog"
      aria-label="Analytics cookies"
    >
      <div className="pointer-events-auto mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-white/15 bg-[var(--header-bg)]/95 p-4 text-sm text-[var(--hero-fg)] shadow-2xl backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <p className="text-left leading-6">
          We use Google Analytics to understand which pages help visitors. No
          names, emails, or form answers are sent. You can decline analytics
          cookies.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setGaConsent("denied")}
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium hover:bg-white/10"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => setGaConsent("granted")}
            className="rounded-full bg-solid-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
