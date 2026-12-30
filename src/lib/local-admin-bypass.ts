import { stripEnvQuotes } from "@/lib/env";

/**
 * Skips the admin login on a developer's own machine.
 *
 * Every condition must hold:
 * - the app runs under `next dev` (production builds always require login)
 * - LOCAL_ADMIN_BYPASS=true is set in `.env.local`
 * - the app is not running on Vercel or another hosting platform
 * - AUTH_URL and the request itself point at localhost
 */

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

const HOSTING_ENV_KEYS = [
  "VERCEL",
  "VERCEL_ENV",
  "VERCEL_URL",
  "NETLIFY",
  "RENDER",
  "RAILWAY_ENVIRONMENT",
  "FLY_APP_NAME",
  "AWS_LAMBDA_FUNCTION_NAME",
  "K_SERVICE",
  "CI",
];

function isLoopbackUrl(value: string | undefined | null) {
  if (!value) return false;
  try {
    return LOOPBACK_HOSTS.has(new URL(value).hostname.toLowerCase());
  } catch {
    return false;
  }
}

function isLoopbackHost(value: string | null) {
  if (!value || /[\s,/@\\?#]/.test(value)) return false;
  return isLoopbackUrl(`http://${value}`);
}

function isLoopbackIp(value: string) {
  const ip = value.trim().toLowerCase().replace(/^::ffff:/, "");
  return ip === "::1" || /^127(\.\d{1,3}){3}$/.test(ip);
}

export function isLocalAdminBypassEnabled() {
  // Keep this check first and literal so production builds remove the bypass.
  if (process.env.NODE_ENV !== "development") return false;

  if (stripEnvQuotes(process.env.LOCAL_ADMIN_BYPASS)?.toLowerCase() !== "true") {
    return false;
  }

  if (HOSTING_ENV_KEYS.some((key) => process.env[key])) return false;

  return isLoopbackUrl(stripEnvQuotes(process.env.AUTH_URL));
}

export function isLocalAdminBypassAllowed(headers: Pick<Headers, "get">) {
  if (!isLocalAdminBypassEnabled()) return false;

  if (!isLoopbackHost(headers.get("host"))) return false;

  const forwardedHost = headers.get("x-forwarded-host");
  if (forwardedHost && !isLoopbackHost(forwardedHost)) return false;

  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor && !forwardedFor.split(",").every(isLoopbackIp)) return false;

  // Other websites open in the same browser must not act as the local admin.
  const origin = headers.get("origin");
  if (origin && !isLoopbackUrl(origin)) return false;

  const fetchSite = headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    // Allow plain link clicks and OAuth redirects back into the app.
    return headers.get("sec-fetch-mode") === "navigate";
  }

  return true;
}
