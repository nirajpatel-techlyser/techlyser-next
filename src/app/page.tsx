import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import WebsiteAuditStrip from "@/components/sections/WebsiteAuditStrip";
import Hero from "@/components/sections/Hero";
import FreeAuditHighlight from "@/components/sections/FreeAuditHighlight";
import FeaturedIn from "@/components/sections/FeaturedIn";
import Services from "@/components/sections/Services";
import WhyChoose from "@/components/sections/WhyChoose";
import Portfolio from "@/components/sections/Portfolio";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import VideoReviews from "@/components/sections/VideoReviews";
import JsonLd from "@/components/seo/JsonLd";
import { faqItems } from "@/data/faq";
import {
  buildPageMetadata,
  faqPageJsonLd,
  howToJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Design & Development Agency in Indore | Techlyser",
  description:
    "Techlyser Web Solutions is an Indore-based web design and development agency — WordPress, Next.js, React, Angular, PHP, Shopify, Wix, Squarespace, and TinaCMS — building fast, conversion-focused websites and apps.",
  path: "/",
});

export default function Home() {
  const jsonLd = [
    webPageJsonLd({
      name: "Web Design & Development Agency in Indore | Techlyser",
      description:
        "Indore-based web design and development agency helping brands build fast, conversion-focused websites and apps across WordPress, Next.js, React, and more.",
      path: "/",
    }),
    faqPageJsonLd(
      faqItems.map((item) => ({
        question: item.question,
        answer: item.answer,
      })),
    ),
    howToJsonLd({
      name: "How to start a web project with Techlyser",
      description:
        "A simple path from consultation to launch for brands working with Techlyser in Indore.",
      steps: [
        {
          name: "Book a free consultation",
          text: "Share your site or goals — we advise on the right stack and scope.",
        },
        {
          name: "Review findings with our team",
          text: "We walk through UX, performance, SEO, and conversion opportunities.",
        },
        {
          name: "Approve a fixed-scope plan",
          text: "Get a clear timeline and quote for design, build, migration, or optimization.",
        },
        {
          name: "Launch and optimize",
          text: "We ship, QA, and continue performance and CRO improvements after go-live.",
        },
      ],
    }),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="bg-surface-dark">
        <Navbar />
        <WebsiteAuditStrip />
        <Hero />
        <FreeAuditHighlight />

        <FeaturedIn />
        <VideoReviews />
        <WhyChoose />
        <Services />

        <Portfolio limit={4} />
        <FAQ />
        <CTA />
      </div>
    </>
  );
}
