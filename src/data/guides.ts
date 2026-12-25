export type GuideSection = {
  heading: string;
  body: string[];
};

export type GuidePage = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  updated: string;
  answer: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
};

export const guides: GuidePage[] = [
  {
    slug: "website-cost-in-indore",
    title: "Website cost in Indore",
    seoTitle: "Website Cost in Indore | Techlyser",
    description:
      "What changes website cost in Indore: pages, design, ecommerce, integrations, and support. Techlyser shares a fixed-scope quote after a free consultation.",
    updated: "25 December 2026",
    answer:
      "Website cost in Indore depends on the number of pages, custom design, ecommerce features, and integrations. Techlyser does not publish one fixed package price for every project. After a free consultation, we share a fixed-scope quote so you know the full cost before work starts.",
    sections: [
      {
        heading: "What usually changes the price",
        body: [
          "A small business website with a few pages costs less than a custom store, membership site, or web app. Extra languages, payment gateways, shipping rules, CRM connections, and content migration also add work.",
          "Design from a template is faster than a custom layout. If you already have text, photos, and product data ready, the timeline and cost stay easier to control.",
        ],
      },
      {
        heading: "What a useful quote should include",
        body: [
          "Ask for the page list, platform, who will add content, revision rounds, SEO setup, launch support, and what is not included. A clear scope prevents surprise charges later.",
          "Techlyser is based in Rau, Indore, and works with businesses in Indore, across India, and worldwide. We reply to consultation requests within 24 hours.",
        ],
      },
      {
        heading: "How to get a quote",
        body: [
          "Share your current website, goals, and examples you like. You can also start with the free website audit on the Techlyser homepage, then book a consultation.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Techlyser have one website package price?",
        answer:
          "No. Cost depends on pages, design, ecommerce, and integrations. You get a fixed-scope quote after a free consultation.",
      },
      {
        question: "Can I start with a free website audit?",
        answer:
          "Yes. Enter your website URL on the Techlyser homepage or open the Website Growth Audit page.",
      },
    ],
  },
  {
    slug: "wordpress-vs-shopify",
    title: "WordPress vs Shopify",
    seoTitle: "WordPress vs Shopify for Indian Businesses | Techlyser",
    description:
      "Choose WordPress for a content or business website you want to edit yourself. Choose Shopify for products, checkout, and store operations.",
    updated: "25 December 2026",
    answer:
      "Choose WordPress when you need a business or content website that your team can edit. Choose Shopify when you need an online store with products, checkout, payments, and order management. Techlyser builds both, and also uses Next.js or React when a custom website or web app is the better fit.",
    sections: [
      {
        heading: "When WordPress is the better fit",
        body: [
          "WordPress works well for service businesses, clinics, consultants, and content sites. You can update pages, blogs, and images without a developer for everyday changes.",
          "It is also a common choice when SEO content and flexible page layouts matter more than a product catalog.",
        ],
      },
      {
        heading: "When Shopify is the better fit",
        body: [
          "Shopify is built for selling. Products, inventory, checkout, payments, and shipping apps are already part of the platform. That usually means a faster store launch than building checkout from scratch.",
          "If you need advanced B2B rules, custom checkout, or a highly custom storefront, Shopify Plus or a headless Next.js storefront may be worth discussing.",
        ],
      },
      {
        heading: "How Techlyser helps you choose",
        body: [
          "We look at what you sell, who will update the site, and how customers enquire or buy. Then we recommend WordPress, Shopify, or a custom build. We also work with Wix, Squarespace, TinaCMS, React, Angular, and PHP when those fit the project.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Shopify only for large stores?",
        answer:
          "No. Shopify also works for smaller stores that need reliable checkout, payments, and product management.",
      },
      {
        question: "Can I move from WordPress to Shopify later?",
        answer:
          "Yes. A planned migration can move products, content, and URLs, with redirects so important pages do not disappear from Google.",
      },
    ],
  },
  {
    slug: "redesign-without-losing-google-traffic",
    title: "Redesign a website without losing Google traffic",
    seoTitle: "Website Redesign Without Losing Google Traffic | Techlyser",
    description:
      "Keep important URLs, add redirects, and launch from staging so a website redesign does not wipe out existing Google traffic.",
    updated: "25 December 2026",
    answer:
      "You can redesign a website without losing Google traffic if important URLs stay the same where possible, changed URLs get redirects, and the new site launches only after pages, forms, and redirects are tested. Techlyser does this work on a staging copy so the live website stays available.",
    sections: [
      {
        heading: "What protects existing rankings",
        body: [
          "Google already knows your current URLs, titles, and content. If those pages disappear without a redirect, visitors and search engines hit broken links.",
          "Keep high-traffic URLs when you can. When a URL must change, add a permanent redirect from the old address to the closest new page.",
        ],
      },
      {
        heading: "What to check before launch",
        body: [
          "Test the main pages on mobile, contact forms, WhatsApp and phone links, page titles, sitemap, and redirects. Confirm that Google can still crawl the new site.",
          "After launch, watch Search Console for crawl errors and fix any missed redirects quickly.",
        ],
      },
      {
        heading: "How Techlyser handles redesigns",
        body: [
          "We review the current site, keep useful content, and rebuild on a staging copy. The live website stays up until you approve the new version. Then we launch, check redirects, and support the site after it goes live.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will a redesign always keep every ranking?",
        answer:
          "No agency can honestly guarantee every ranking. Careful URLs, redirects, and testing give the new site the best chance to keep the traffic you already have.",
      },
      {
        question: "Should I redesign or fix the current website?",
        answer:
          "If visitors cannot see what you offer, pages are slow, or contact options are hard to find, a focused fix may be enough. A full redesign helps when the structure itself is holding the business back.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
