/**
 * Official Techlyser brand positioning for AI blog writing.
 * Services/URLs must match real project routes — never invent pages.
 */

import { services } from "@/data/services";

export const TECHLYSER_POSITIONING = `Techlyser is a modern full-stack web design and development agency that helps businesses build scalable, high-performance, conversion-focused digital experiences.`;

/** Only URLs that exist in this Next.js app. */
export const TECHLYSER_INTERNAL_URLS = [
  "/services",
  "/services/shopify",
  "/services/nextjs",
  "/services/wordpress",
  "/services/ui-ux",
  "/services/performance",
  "/services/seo",
  "/platforms",
  "/website-growth-audit",
  "/shopify-developers-india",
  "/free-shopify-audit",
  "/contact",
  "/resources",
  "/blog",
  "/about",
  "/portfolio",
] as const;

export const TARGET_AUDIENCE_PROFILE =
  "startup founders, SME owners, ecommerce/D2C brands, SaaS companies, agencies needing partners, and businesses with outdated, slow, or low-converting websites who need custom development, Shopify/Next.js/WordPress work, SEO, CRO, or AI integration";

export function isAllowedInternalHref(href: string): boolean {
  const path = href.trim().split("?")[0]?.split("#")[0] || "";
  return (TECHLYSER_INTERNAL_URLS as readonly string[]).includes(path);
}

export function formatServicesForPrompt(): string {
  return services
    .map((s) => `- ${s.title} (${s.href}): ${s.description}`)
    .join("\n");
}

export function formatInternalUrlsForPrompt(): string {
  return TECHLYSER_INTERNAL_URLS.join(", ");
}
