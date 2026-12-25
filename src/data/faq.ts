import {
  Clock,
  CreditCard,
  Rocket,
  ArrowLeftRight,
  Shield,
  Code2,
  Headset,
  Search,
  Smartphone,
  MessageCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  icon: LucideIcon;
  category?: string;
}

export const faqSectionMeta = {
  caption: "FAQ",
  title: "Questions people ask",
  titleHighlight: "before hiring a web agency",
  description:
    "Straight answers on website cost, timeline, Google visibility, and getting more enquiries. Still unsure? Book a free consultation — we reply within 24 hours.",
  ctaText: "Book a free consultation",
  ctaHref: "/contact",
};

export const faqItems: FaqItem[] = [
  {
    id: 1,
    icon: CreditCard,
    category: "agency",
    question: "How much does a website cost in India?",
    answer:
      "Website cost depends on the number of pages, custom design, ecommerce features, and integrations. Techlyser does not use one fixed package price for every project. After a free consultation, we share a fixed-scope quote so you know the full cost before work starts, with no hidden charges. Read the website cost guide at https://techlyser.com/website-cost-in-indore.",
  },
  {
    id: 2,
    icon: Clock,
    category: "agency",
    question: "How long does it take to build a business website?",
    answer:
      "A simple landing page can go live in about 1–2 weeks. Most business websites take 2–6 weeks. Ecommerce stores, website migrations, and custom web apps usually take 4–8 weeks. You get a clear timeline after we review your pages, content, and features.",
  },
  {
    id: 3,
    icon: MessageCircle,
    category: "agency",
    question: "Why is my website not getting leads or enquiries?",
    answer:
      "A website usually fails to bring enquiries when visitors cannot quickly see what you offer, the pages are slow on mobile, the contact option is hard to find, or Google is not showing the site. A full redesign is not always the first fix. Enter your website URL in the free audit search on our homepage, and we review design, speed, SEO, and conversion issues.",
  },
  {
    id: 4,
    icon: Search,
    category: "agency",
    question: "How can my website show up on Google?",
    answer:
      "Google needs to find, index, and understand your pages. That requires a crawlable website, clear page titles, fast mobile pages, useful service content, and a sitemap. When we build or improve a website, we set up this technical SEO foundation. No agency can honestly guarantee a number-one ranking, but a clear, fast site gives Google a page it can show for the right searches.",
  },
  {
    id: 5,
    icon: Code2,
    category: "agency",
    question: "Should I choose WordPress, Shopify, or a custom website?",
    answer:
      "WordPress is a strong fit for a business or content website you want to edit yourself. Shopify is built for online stores, products, and checkout. Next.js or React fits a custom, high-performance website or web app. Techlyser recommends the platform that matches your goals, budget, and who will update the site. We build on WordPress, Next.js, React, Angular, PHP, Shopify, Wix, Squarespace, and TinaCMS. See https://techlyser.com/wordpress-vs-shopify.",
  },
  {
    id: 6,
    icon: ArrowLeftRight,
    category: "agency",
    question: "Can you redesign my website without losing Google traffic?",
    answer:
      "Yes. We keep important URLs where possible, add redirects when a URL must change, and move content carefully. Work happens on a staging copy, so your live website stays available. We test pages, forms, and redirects before launch so visitors and search engines are not left with broken links. Read https://techlyser.com/redesign-without-losing-google-traffic.",
  },
  {
    id: 7,
    icon: Smartphone,
    category: "agency",
    question: "Will my website work well on mobile phones?",
    answer:
      "Yes. Most people open a website on a phone, so we design the layout, buttons, forms, and checkout to work on mobile, tablet, and desktop. A mobile-friendly website is also easier for customers to use and helps with Google search.",
  },
  {
    id: 8,
    icon: Shield,
    category: "agency",
    question: "Can I update the website myself after launch?",
    answer:
      "Yes, when the website is built on a CMS such as WordPress, Shopify, Wix, Squarespace, or TinaCMS. We set it up so your team can change text, images, and products without waiting for a developer. A custom web app can also include an admin area when that is part of the project scope.",
  },
  {
    id: 9,
    icon: Headset,
    category: "agency",
    question: "What support do I get after the website goes live?",
    answer:
      "Every project includes a period of free post-launch support for bugs, small tweaks, and questions. After that, monthly support is available for updates, performance checks, and new features, so you still have a web team when the business needs changes.",
  },
  {
    id: 10,
    icon: Rocket,
    category: "agency",
    question: "How do I get a free website audit or consultation?",
    answer:
      "Enter your website URL in the free audit search on the Techlyser homepage, or book a free consultation from the contact page. Techlyser Web Solutions is based in Indore and works with businesses across India and worldwide. Share your goals, and we typically reply within 24 hours.",
  },
];
