"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { hasGaConsent, sendGaPageView } from "@/lib/ga";

/**
 * Sends one page_view per App Router location. gtag config uses
 * send_page_view: false so the initial load is not double-counted.
 * Keep GA4 Enhanced Measurement "page changes based on browser history
 * events" off so history-api virtual pageviews are not duplicated.
 */
export default function GaRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPath = useRef("");

  useEffect(() => {
    function sendIfNeeded() {
      if (!hasGaConsent()) return;
      const search = searchParams.size ? `?${searchParams.toString()}` : "";
      const nextPath = `${pathname}${search}`;
      if (lastPath.current === nextPath) return;
      lastPath.current = nextPath;
      sendGaPageView(pathname, search);
    }

    sendIfNeeded();
    window.addEventListener("techlyser-ga-consent", sendIfNeeded);
    return () => window.removeEventListener("techlyser-ga-consent", sendIfNeeded);
  }, [pathname, searchParams]);

  return null;
}
