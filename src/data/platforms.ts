export type ServicePillarId = "ecommerce" | "apps" | "cms";

export type PlatformItem = {
  id: string;
  name: string;
  pillar: ServicePillarId;
  summary: string;
  href?: string;
};

export const servicePillars: Array<{
  id: ServicePillarId;
  title: string;
  description: string;
}> = [
  {
    id: "ecommerce",
    title: "Ecommerce",
    description:
      "Conversion-focused online selling experiences — Shopify and ecommerce-ready website builds.",
  },
  {
    id: "apps",
    title: "Custom web apps",
    description:
      "Product-grade builds on Next.js, React, Angular, and PHP for marketing sites, portals, and tools.",
  },
  {
    id: "cms",
    title: "CMS & website builders",
    description:
      "Editable, content-friendly websites on WordPress, TinaCMS, Wix, and Squarespace.",
  },
];

export const platforms: PlatformItem[] = [
  {
    id: "wordpress",
    name: "WordPress",
    pillar: "cms",
    summary:
      "Custom themes, Gutenberg experiences, and maintainable content sites your team can update.",
    href: "/services/wordpress",
  },
  {
    id: "nextjs",
    name: "Next.js",
    pillar: "apps",
    summary:
      "Fast App Router sites and apps with strong SEO, TypeScript, and production-ready architecture.",
    href: "/services/nextjs",
  },
  {
    id: "react",
    name: "React",
    pillar: "apps",
    summary:
      "Interactive interfaces, dashboards, and component systems built for long-term maintainability.",
  },
  {
    id: "angular",
    name: "Angular",
    pillar: "apps",
    summary:
      "Structured enterprise-friendly web applications with clear modules and scalable patterns.",
  },
  {
    id: "php",
    name: "PHP",
    pillar: "apps",
    summary:
      "Reliable custom backends, CMS extensions, and web applications tailored to business workflows.",
  },
  {
    id: "shopify",
    name: "Shopify",
    pillar: "ecommerce",
    summary:
      "Custom themes, migrations, Plus-ready storefronts, and performance-focused ecommerce builds.",
    href: "/services/shopify",
  },
  {
    id: "wix",
    name: "Wix",
    pillar: "cms",
    summary:
      "Polished brand sites and launches when speed-to-market and easy editing matter most.",
  },
  {
    id: "squarespace",
    name: "Squarespace",
    pillar: "cms",
    summary:
      "Design-forward websites with clean structure, strong visuals, and simple content ownership.",
  },
  {
    id: "tinacms",
    name: "TinaCMS",
    pillar: "cms",
    summary:
      "Git-backed content editing for modern Next.js sites — flexible for marketing teams.",
  },
];
