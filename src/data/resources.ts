export type ResourceLink = {
  title: string;
  description: string;
  href: string;
  badge?: string;
};

export type ResourceCluster = {
  title: string;
  description: string;
  pillarHref: string;
  articles: ResourceLink[];
};

/** Free Resources hub — pillar pages + published cluster articles. */
export const resourceHero = {
  title: "Free Web Design & Growth Resources",
  description:
    "Guides, checklists, and playbooks from Techlyser — built for brands choosing the right web stack, improving performance, and growing online.",
};

export const leadMagnets: ResourceLink[] = [
  {
    title: "Free Website Growth Audit",
    description:
      "Analyze any public website for design, SEO, UX, performance, and conversion opportunities — then get a branded PDF report by email.",
    href: "/website-growth-audit",
    badge: "Lead magnet",
  },
  {
    title: "Platforms we work with",
    description:
      "WordPress, Next.js, React, Angular, PHP, Shopify, Wix, Squarespace, TinaCMS — and how we help you choose.",
    href: "/platforms",
    badge: "Guide",
  },
  {
    title: "Free Shopify Growth Audit",
    description:
      "We review performance, UX, conversion, accessibility, and SEO — then fix the first two high-impact issues where feasible.",
    href: "/free-shopify-audit",
    badge: "Shopify",
  },
  {
    title: "Shopify Developers India hub",
    description:
      "Nationwide Shopify developer pages for Indore, Mumbai, Ahmedabad, Bangalore, Pune, Delhi, Hyderabad, Chennai, and Gujarat.",
    href: "/shopify-developers-india",
    badge: "SEO hub",
  },
];

export const resourceClusters: ResourceCluster[] = [
  {
    title: "Shopify Developers India",
    description:
      "How to hire, what Shopify Plus unlocks, and how to choose an agency that ships conversion-ready stores.",
    pillarHref: "/shopify-developers-india",
    articles: [
      {
        title: "Hire Shopify developers in India: cost, timeline & checklist",
        description:
          "Budget ranges, delivery timelines, red flags, and a practical hiring scorecard.",
        href: "/hire-shopify-developers-india-cost-timeline-checklist",
      },
      {
        title: "Shopify Plus vs Shopify for Indian brands",
        description:
          "When Plus is worth it for volume, B2B, checkout extensibility, and multi-store ops.",
        href: "/shopify-plus-vs-shopify-indian-brands",
      },
    ],
  },
  {
    title: "Headless & Next.js",
    description:
      "When headless Shopify pays off — and how Next.js teams in India should approach SEO and performance.",
    pillarHref: "/services/nextjs",
    articles: [
      {
        title: "Next.js headless Shopify development in India",
        description:
          "ROI scenarios, stack choices, and how Techlyser builds headless storefronts that still rank.",
        href: "/nextjs-headless-shopify-development-india",
      },
    ],
  },
  {
    title: "Platform decisions",
    description:
      "Fair comparisons for Indian D2C and SMB teams choosing between Shopify and WooCommerce.",
    pillarHref: "/services/shopify",
    articles: [
      {
        title: "Shopify vs WooCommerce for Indian D2C (2026)",
        description:
          "Payments, COD, apps, total cost of ownership, and when each platform wins.",
        href: "/shopify-vs-woocommerce-india-2026",
      },
      {
        title: "WordPress vs Shopify",
        description:
          "When a business website needs WordPress, and when a store needs Shopify.",
        href: "/wordpress-vs-shopify",
      },
    ],
  },
  {
    title: "Website cost and redesigns",
    description:
      "Straight answers on website cost in Indore and how to redesign without losing Google traffic.",
    pillarHref: "/website-cost-in-indore",
    articles: [
      {
        title: "Website cost in Indore",
        description:
          "What changes the price, what a quote should include, and how to get a fixed-scope estimate.",
        href: "/website-cost-in-indore",
      },
      {
        title: "Redesign without losing Google traffic",
        description:
          "Keep important URLs, add redirects, and launch from staging.",
        href: "/redesign-without-losing-google-traffic",
      },
    ],
  },
];

export const resourceFaqs = [
  {
    question: "Are these resources free?",
    answer:
      "Yes. Guides on this page are free to read. The Free Shopify Growth Audit is a limited complimentary review for serious brands — not a DIY PDF dump.",
  },
  {
    question: "Who writes these guides?",
    answer:
      "Techlyser Web Solutions — a Shopify, Shopify Plus, Next.js, and WordPress agency based in India. Content reflects real delivery experience, not generic AI filler.",
  },
  {
    question: "Can I request a topic?",
    answer:
      "Yes. Contact us with the question your team is stuck on. High-intent topics often become the next published guide.",
  },
];
