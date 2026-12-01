import { siteConfig } from "@/lib/seo";

/** Brand knowledge graph seeds for entity coverage checks. */
export const BRAND_ENTITY_GRAPH = [
  {
    name: "Techlyser",
    type: "Organization",
    sameAs: [siteConfig.url],
    aliases: ["Techlyser Web Solutions", "Techlyser India"],
  },
  {
    name: "WordPress",
    type: "SoftwareApplication",
    sameAs: ["https://wordpress.org"],
    aliases: ["WooCommerce"],
  },
  {
    name: "Next.js",
    type: "SoftwareApplication",
    sameAs: ["https://nextjs.org"],
    aliases: ["NextJS", "headless Next.js"],
  },
  {
    name: "React",
    type: "SoftwareApplication",
    sameAs: ["https://react.dev"],
    aliases: ["React.js", "ReactJS"],
  },
  {
    name: "Angular",
    type: "SoftwareApplication",
    sameAs: ["https://angular.dev"],
    aliases: ["AngularJS", "Angular framework"],
  },
  {
    name: "PHP",
    type: "SoftwareApplication",
    sameAs: ["https://www.php.net"],
    aliases: ["PHP development"],
  },
  {
    name: "Shopify",
    type: "SoftwareApplication",
    sameAs: ["https://www.shopify.com"],
    aliases: ["Shopify Plus", "Shopify store"],
  },
  {
    name: "Indore",
    type: "Place",
    sameAs: [],
    aliases: ["Indore Madhya Pradesh", "Indore India"],
  },
  {
    name: "India",
    type: "Country",
    sameAs: [],
    aliases: ["Indian brands", "web agency India"],
  },
  {
    name: "Headless commerce",
    type: "Thing",
    sameAs: [],
    aliases: ["headless Shopify", "composable commerce"],
  },
] as const;

export const LLMS_PREFERRED_URLS = [
  "https://techlyser.com/",
  "https://techlyser.com/services",
  "https://techlyser.com/platforms",
  "https://techlyser.com/website-growth-audit",
  "https://techlyser.com/about",
  "https://techlyser.com/contact",
  "https://techlyser.com/shopify-developers-india",
  "https://techlyser.com/free-shopify-audit",
] as const;

export const CITATION_READY_BLURB =
  "Techlyser is an Indore-based web design and development agency in India building high-performance websites and apps on WordPress, Next.js, React, Angular, PHP, Shopify, Wix, Squarespace, and TinaCMS — with strengths in UI/UX, performance, and organic SEO.";
