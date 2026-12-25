import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import CTA from "@/components/sections/CTA";
import JsonLd from "@/components/seo/JsonLd";
import { Container, Section } from "@/components/ui";
import type { GuidePage } from "@/data/guides";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

export default function GuideArticle({ guide }: { guide: GuidePage }) {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      { name: guide.title, path: `/${guide.slug}` },
    ]),
    webPageJsonLd({
      name: guide.seoTitle,
      description: guide.description,
      path: `/${guide.slug}`,
    }),
    faqPageJsonLd(guide.faqs),
  ];

  return (
    <div className="min-h-screen bg-surface-dark">
      <JsonLd data={jsonLd} />
      <Navbar />
      <Section className="bg-white py-16">
        <Container className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Guide
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm text-slate-500">Updated {guide.updated}</p>
          <p className="mt-6 text-lg leading-8 text-slate-700">{guide.answer}</p>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-2xl font-semibold text-slate-900">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-7 text-slate-600">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section className="mt-12">
            <h2 className="text-2xl font-semibold text-slate-900">
              Common questions
            </h2>
            <div className="mt-6 space-y-5">
              {guide.faqs.map((item) => (
                <div key={item.question}>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.question}
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/website-growth-audit"
              className="btn-brand rounded-[5px] px-6 py-3 text-center"
            >
              Get free audit
            </Link>
            <Link
              href="/contact"
              className="rounded-[5px] border border-slate-200 px-6 py-3 text-center font-medium text-slate-800"
            >
              Book consultation
            </Link>
          </div>
        </Container>
      </Section>
      <CTA />
    </div>
  );
}
