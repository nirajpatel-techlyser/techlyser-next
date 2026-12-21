import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import WhyChoose from "@/components/sections/WhyChoose";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import { faqItems } from "@/data/faq";
import { buildPageMetadata, faqPageJsonLd, webPageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Techlyser — Web Design & Development Agency",
  description:
    "Contact Techlyser Web Solutions, an Indore-based web design and development agency. Free consultation and typically a response within 24 hours.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Contact Techlyser",
            description:
              "Contact Techlyser for web design, WordPress, Next.js, React, Angular, PHP, and custom development projects in India.",
            path: "/contact",
            type: "ContactPage",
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
        <ContactHero />
        <ContactForm />

        <WhyChoose />
        <FAQ />
        <CTA />
      </div>
    </>
  );
}
