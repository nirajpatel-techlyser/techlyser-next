import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import CTA from "@/components/sections/CTA";
import JsonLd from "@/components/seo/JsonLd";
import { highlightPhrase } from "@/components/ui/Highlight";
import { Container, Section } from "@/components/ui";
import { platforms, servicePillars } from "@/data/platforms";
import { buildPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Platforms We Work With | Techlyser",
  description:
    "Techlyser builds on WordPress, Next.js, React, Angular, PHP, Shopify, Wix, Squarespace, and TinaCMS — choose the stack that fits your business.",
  path: "/platforms",
});

export default function PlatformsPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd
        data={webPageJsonLd({
          name: "Platforms We Work With",
          description:
            "Web design and development across WordPress, Next.js, React, Angular, PHP, Shopify, Wix, Squarespace, and TinaCMS.",
          path: "/platforms",
        })}
      />
      <Navbar />
      <main>
        <Section className="bg-surface-dark text-hero-fg">
          <Container className="py-16 sm:py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Platforms
            </p>
            <h1 className="mt-4 max-w-3xl text-balance font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
              {highlightPhrase(
                "Built on the stack that fits your goals",
                "fits your goals",
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-hero-fg-muted">
              We are a web design and development agency — not locked to one
              platform. Explore the technologies we ship on every week.
            </p>
          </Container>
        </Section>

        <Section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="grid gap-6 md:grid-cols-3">
              {servicePillars.map((pillar) => (
                <article
                  key={pillar.id}
                  className="rounded-[5px] border border-slate-200 bg-slate-50 p-6"
                >
                  <h2 className="font-heading text-xl font-semibold text-slate-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {platforms.map((platform) => (
                <article
                  key={platform.id}
                  id={platform.id}
                  className="scroll-mt-28 rounded-[5px] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    {
                      servicePillars.find((item) => item.id === platform.pillar)
                        ?.title
                    }
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-semibold text-slate-900">
                    {platform.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {platform.summary}
                  </p>
                  {platform.href ? (
                    <Link
                      href={platform.href}
                      className="mt-5 inline-flex text-sm font-medium text-primary hover:underline"
                    >
                      Explore related service
                    </Link>
                  ) : (
                    <Link
                      href="/contact"
                      className="mt-5 inline-flex text-sm font-medium text-primary hover:underline"
                    >
                      Talk about a {platform.name} project
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </Container>
        </Section>

        <CTA />
      </main>
    </div>
  );
}
