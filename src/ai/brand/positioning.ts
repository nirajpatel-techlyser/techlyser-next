/**
 * Official Techlyser brand positioning for content automation.
 * Services/URLs must match real project routes — never invent pages.
 */

import { services } from "@/data/services";

export const TECHLYSER_POSITIONING = `Techlyser is a modern full-stack web design and development agency that helps businesses build scalable, high-performance, conversion-focused digital experiences.`;

/** Official service titles from src/data/services.ts */
export const TECHLYSER_SERVICE_TITLES = services.map((s) => s.title);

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

export type ContentPillarId =
  | "web-development"
  | "web-design-ux"
  | "ecommerce"
  | "video-editor"
  | "ai-automation"
  | "product-catalogs"
  | "ai-flows"
  | "ai-generators"
  | "agentic-ai"
  | "agents-for-you"
  | "ai-web"
  | "seo-organic"
  | "business-technology";

/** Daily autopilot prefers these so the site reads as an AI practice. */
export const AI_CONTENT_PILLAR_IDS = [
  "video-editor",
  "ai-automation",
  "product-catalogs",
  "ai-flows",
  "ai-generators",
  "agentic-ai",
  "agents-for-you",
  "ai-web",
] as const satisfies readonly ContentPillarId[];

export const CONTENT_PILLARS: Record<
  ContentPillarId,
  { label: string; terms: readonly string[]; goal: string }
> = {
  "web-development": {
    label: "Web Development",
    terms: [
      "full-stack",
      "full stack",
      "web development",
      "next.js",
      "nextjs",
      "react",
      "react.js",
      "reactjs",
      "php",
      "angular",
      "angularjs",
      "node.js",
      "nodejs",
      "api",
      "architecture",
      "scalable",
      "performance",
      "maintainability",
      "frontend",
      "backend",
      "custom web",
      "web application",
      "legacy",
      "technical debt",
    ],
    goal: "Attract businesses needing development partners",
  },
  "web-design-ux": {
    label: "Web Design & UX",
    terms: [
      "ux",
      "ui",
      "user experience",
      "landing page",
      "responsive",
      "mobile ux",
      "redesign",
      "accessibility",
      "navigation",
      "checkout ux",
      "design system",
      "user journey",
      "conversion-focused design",
      "website design",
    ],
    goal: "Attract businesses that need better websites and experiences",
  },
  ecommerce: {
    label: "Ecommerce",
    terms: [
      "shopify",
      "ecommerce",
      "e-commerce",
      "d2c",
      "dtc",
      "product page",
      "pdp",
      "collection",
      "checkout",
      "storefront",
      "woocommerce",
      "cart abandonment",
      "product discovery",
    ],
    goal: "Help merchants build scalable, converting storefronts",
  },
  "video-editor": {
    label: "Video Editor",
    terms: [
      "video editor",
      "video editing",
      "ai video",
      "product video",
      "short-form video",
      "video workflow",
    ],
    goal: "Show Techlyser builds AI video editing for business content",
  },
  "ai-automation": {
    label: "AI Automation",
    terms: [
      "ai automation",
      "workflow automation",
      "business automation",
      "automated workflow",
      "repetitive work",
    ],
    goal: "Show Techlyser automates repetitive business work with AI",
  },
  "product-catalogs": {
    label: "Product Catalogs",
    terms: [
      "product catalog",
      "product catalogs",
      "product catalogue",
      "product catalogues",
      "catalog generation",
      "catalogue generation",
      "sku data",
    ],
    goal: "Show Techlyser builds AI product catalogs that stay accurate",
  },
  "ai-flows": {
    label: "AI Flows",
    terms: [
      "ai flow",
      "ai flows",
      "multi-step ai",
      "prompt flow",
      "ai pipeline",
    ],
    goal: "Show Techlyser designs multi-step AI flows for real operations",
  },
  "ai-generators": {
    label: "AI Generators",
    terms: [
      "ai generator",
      "ai generators",
      "content generator",
      "product description generator",
      "generation workflow",
      "generative ai",
    ],
    goal: "Show Techlyser builds AI generators businesses can publish from",
  },
  "agentic-ai": {
    label: "Agentic AI",
    terms: [
      "agentic ai",
      "agentic",
      "autonomous agent",
      "multi-agent",
      "tool-using agent",
    ],
    goal: "Show Techlyser ships agentic AI that finishes business tasks",
  },
  "agents-for-you": {
    label: "Agents for You",
    terms: [
      "agents for you",
      "ai agents for you",
      "custom ai agent",
      "ai agent for",
      "business agent",
    ],
    goal: "Show Techlyser builds custom AI agents for a specific business",
  },
  "ai-web": {
    label: "AI + Web",
    terms: [
      "ai seo",
      "ai search",
      "llm",
      "geo",
      "aeo",
      "llmo",
      "ai commerce",
      "ai-powered",
      "ai integration",
      "chat interface",
      "structured data",
    ],
    goal: "Position Techlyser as a forward-looking technical agency",
  },
  "seo-organic": {
    label: "SEO + Organic Growth",
    terms: [
      "seo",
      "technical seo",
      "core web vitals",
      "schema",
      "structured data",
      "internal linking",
      "search intent",
      "crawlability",
      "indexing",
      "organic",
      "page speed",
    ],
    goal: "Generate long-term organic search traffic",
  },
  "business-technology": {
    label: "Business + Technology",
    terms: [
      "rebuild",
      "modernis",
      "moderniz",
      "roi",
      "digital transformation",
      "custom software",
      "saas vs",
      "scalability",
      "outdated website",
      "business process",
      "technology decision",
      "website roi",
    ],
    goal: "Target founders and decision-makers",
  },
};

export const TARGET_AUDIENCE_PROFILE =
  "startup founders, SME owners, ecommerce/D2C brands, SaaS companies, agencies needing partners, and businesses with outdated, slow, or low-converting websites who need custom development, Shopify/Next.js/WordPress work, SEO, CRO, or AI integration";

export const SERVICE_RELEVANCE_TERMS = [
  "shopify",
  "next.js",
  "nextjs",
  "wordpress",
  "woocommerce",
  "php",
  "react",
  "react.js",
  "reactjs",
  "angular",
  "angularjs",
  "ui",
  "ux",
  "design",
  "performance",
  "seo",
  "cro",
  "conversion",
  "ecommerce",
  "full-stack",
  "full stack",
  "web development",
  "api",
  "integration",
  "ai",
  "ai automation",
  "ai agent",
  "agentic",
  "video editor",
  "product catalog",
  "ai flow",
  "ai generator",
  "headless",
  "migration",
  "redesign",
  "rebuild",
  "automation",
  "crm",
  "audit",
] as const;

export function detectContentPillars(
  ...parts: Array<string | null | undefined>
): ContentPillarId[] {
  const hay = parts
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  const matched: ContentPillarId[] = [];
  for (const [id, pillar] of Object.entries(CONTENT_PILLARS) as Array<
    [ContentPillarId, (typeof CONTENT_PILLARS)[ContentPillarId]]
  >) {
    if (pillar.terms.some((t) => hay.includes(t))) matched.push(id);
  }
  return matched;
}

export function isAllowedInternalHref(href: string): boolean {
  const path = href.trim().split("?")[0]?.split("#")[0] || "";
  if (!path.startsWith("/")) return false;
  return TECHLYSER_INTERNAL_URLS.some(
    (allowed) => path === allowed || path.startsWith(`${allowed}/`),
  );
}

export function formatServicesForPrompt(): string {
  return services
    .map((s) => `- ${s.title} (${s.href}): ${s.description}`)
    .join("\n");
}

export function formatInternalUrlsForPrompt(): string {
  return TECHLYSER_INTERNAL_URLS.join(", ");
}
