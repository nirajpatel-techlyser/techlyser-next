export const GA_CONSENT_STORAGE_KEY = "techlyser_ga_consent";
export const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/;

const ALLOWED_PARAM_KEYS = ["source", "cta", "method"] as const;
const REDACT_QUERY_KEYS = /^(email|e-?mail|phone|tel|name|message|url|website)$/i;

export type GaConsentValue = "granted" | "denied";

export type GaEventParams = Partial<
  Record<(typeof ALLOWED_PARAM_KEYS)[number], string>
>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __TECHLYSER_GA_READY?: boolean;
  }
}

export function getGaMeasurementId() {
  const value = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
  return GA_MEASUREMENT_ID_PATTERN.test(value) ? value : "";
}

export function isSafeGaParam(value: string) {
  return value.length > 0 && value.length <= 40 && /^[a-z0-9_-]+$/i.test(value);
}

export function sanitizeGaParams(
  details?: Record<string, string>,
): GaEventParams {
  const params: GaEventParams = {};
  if (!details) return params;
  for (const key of ALLOWED_PARAM_KEYS) {
    const value = details[key];
    if (typeof value === "string" && isSafeGaParam(value)) {
      params[key] = value;
    }
  }
  return params;
}

/** Keep path for analytics; drop emails and form-like query values. */
export function safePagePath(pathname: string, search = "") {
  const path = pathname || "/";
  if (!search || search === "?") return path;
  const params = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search,
  );
  for (const key of [...params.keys()]) {
    const value = params.get(key) || "";
    if (REDACT_QUERY_KEYS.test(key) || value.includes("@")) {
      params.delete(key);
    }
  }
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

export function readGaConsent(): GaConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(GA_CONSENT_STORAGE_KEY);
    if (value === "granted" || value === "denied") return value;
  } catch {
    // Private mode can block storage.
  }
  return null;
}

export function writeGaConsent(value: GaConsentValue) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GA_CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage failures.
  }
}

export function setGaConsent(value: GaConsentValue) {
  writeGaConsent(value);
  updateGaConsent(value);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("techlyser-ga-consent"));
  }
}

export function hasGaConsent() {
  return readGaConsent() === "granted";
}

function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag(...args);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args);
}

export function updateGaConsent(value: GaConsentValue) {
  gtag("consent", "update", {
    analytics_storage: value,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export function sendGaPageView(pathname: string, search = "") {
  if (typeof window === "undefined" || !hasGaConsent()) return;
  const pagePath = safePagePath(pathname, search);
  gtag("event", "page_view", {
    page_path: pagePath,
    page_location: `${window.location.origin}${pagePath}`,
    page_title: document.title,
  });
}

export function trackGaEvent(
  eventName: string,
  details?: Record<string, string>,
) {
  if (typeof window === "undefined" || !hasGaConsent()) return;
  if (!/^[a-z][a-z0-9_]{1,39}$/i.test(eventName)) return;
  gtag("event", eventName, sanitizeGaParams(details));
}
