import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import WhyChoose from "@/components/sections/WhyChoose";
import Portfolio from "@/components/sections/Portfolio";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import JsonLd from "@/components/seo/JsonLd";
import { faqItems } from "@/data/faq";
import {
  buildPageMetadata,
  collectionPageJsonLd,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Design & Development Portfolio | Techlyser",
  description:
    "Explore Techlyser's portfolio — websites, ecommerce experiences, and digital products across WordPress, Next.js, React, Shopify, and more.",
  path: "/portfolio",
  keywords: [
    "web design portfolio India",
    "web development case studies",
    "ecommerce website portfolio",
    "Techlyser work",
  ],
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={[
          collectionPageJsonLd({
            name: "Portfolio — Techlyser",
            description:
              "Selected web design and development projects by Techlyser Web Solutions.",
            path: "/portfolio",
          }),
          faqPageJsonLd(
            faqItems.map((item) => ({
              question: item.question,
              answer: item.answer,
            })),
          ),
        ]}
      />
      <div className="bg-surface-dark">
        <Navbar />
        <Portfolio headingAs="h1" showFilters />
        <WhyChoose />
        <FAQ />
        <CTA />
      </div>
    </>
  );
}
