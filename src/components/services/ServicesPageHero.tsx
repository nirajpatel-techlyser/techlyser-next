import Link from "next/link";

import { Badge, Container, Section } from "@/components/ui";
import Highlight from "@/components/ui/Highlight";

export default function ServicesPageHero() {
  return (
    <Section className="relative overflow-hidden bg-surface-dark text-hero-fg">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
      />

      <Container className="relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="border border-white/10 bg-white/8 text-primary">
            Our Services
          </Badge>
          <h1 className="mt-6 text-balance font-heading text-3xl font-semibold tracking-tight text-hero-fg sm:text-5xl lg:text-[3.25rem]">
            Web design & development that{" "}
            <Highlight>grows your business</Highlight>
          </h1>
          <p className="mt-6 text-lg leading-8 text-hero-fg-muted">
            From WordPress and Next.js to React, Angular, PHP, Shopify, Wix,
            Squarespace, and TinaCMS — explore how Techlyser helps ambitious
            brands launch faster and convert better.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="btn-brand w-full rounded-[5px] px-7 py-3.5 text-center shadow-[0_12px_28px_-12px_rgba(255,0,0,0.55)] sm:w-auto"
            >
              Start a Project
            </Link>
            <Link
              href="/platforms"
              className="bg-solid-white w-full rounded-[5px] px-7 py-3.5 text-center font-medium text-[#0a0a0a] transition hover:bg-slate-100 sm:w-auto"
            >
              View Platforms
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
