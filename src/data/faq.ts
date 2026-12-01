import {
  Clock,
  CreditCard,
  Rocket,
  ArrowLeftRight,
  Shield,
  Code2,
  Headset,
  Layers,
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
  title: "Questions we",
  titleHighlight: "get all the time",
  description:
    "Everything you need to know before starting a project with us. Still have a question? Just drop us a message — we reply within a few hours.",
  ctaText: "Ask us directly",
  ctaHref: "/contact",
};

export const faqItems: FaqItem[] = [
  {
    id: 1,
    icon: Layers,
    category: "agency",
    question: "What platforms and tech stacks do you work with?",
    answer:
      "We're a full-stack web agency. We regularly build and maintain projects on WordPress, Next.js, React, Angular, PHP, Shopify, Wix, Squarespace, and TinaCMS. We'll recommend the stack that fits your goals, timeline, and budget — not force one platform.",
  },
  {
    id: 2,
    icon: Clock,
    category: "agency",
    question: "How long does a typical web project take?",
    answer:
      "Most marketing sites and custom builds take 2–6 weeks depending on scope. Simpler landing pages can go live in about 1–2 weeks. Larger ecommerce builds, migrations, or complex apps typically run 4–8 weeks. You get a specific timeline after the scoping call.",
  },
  {
    id: 3,
    icon: CreditCard,
    category: "agency",
    question: "How does pricing work?",
    answer:
      "We quote fixed scope after a discovery call. Landing pages and smaller sites start lower; full custom themes, WordPress builds, Next.js apps, and complex ecommerce work scale with features and integrations. You always know the exact cost before we start — no hidden charges.",
  },
  {
    id: 4,
    icon: Rocket,
    category: "agency",
    question: "Do you work with new brands launching for the first time?",
    answer:
      "Yes — many of our clients are launching their first website. We guide platform choice, design, content structure, payments (when ecommerce), and go-live. You don't need deep technical knowledge; we handle the build and hand you something ready to grow.",
  },
  {
    id: 5,
    icon: ArrowLeftRight,
    category: "agency",
    question: "Can you migrate my site from another platform?",
    answer:
      "Yes. We've migrated from WordPress, WooCommerce, Magento, Wix, Squarespace, Shopify, and custom-built sites. We move content, products, URLs, and critical data carefully, plan redirects for SEO, and run QA before cutover so downtime stays minimal.",
  },
  {
    id: 6,
    icon: Shield,
    category: "agency",
    question: "Will you work on my live site without breaking it?",
    answer:
      "We develop on staging, drafts, or duplicate environments — not by hacking away on production. Your visitors keep using the live site. We only publish after testing and your approval, usually in a short, planned deploy window.",
  },
  {
    id: 7,
    icon: Code2,
    category: "agency",
    question: "Which technologies should I choose for my project?",
    answer:
      "It depends on your goals. WordPress and TinaCMS suit content-led sites; Next.js and React fit custom apps and high-performance marketing sites; Angular and PHP power complex web apps; Shopify, Wix, and Squarespace work well for ecommerce and faster launches. We recommend the stack that fits — not a one-size platform.",
  },
  {
    id: 8,
    icon: Headset,
    category: "agency",
    question: "What support do I get after launch?",
    answer:
      "Every project includes a window of free post-launch support for bugs, small tweaks, and questions. After that we offer monthly retainers for updates, performance monitoring, and new features — so you have a long-term web team when you need one.",
  },
];
