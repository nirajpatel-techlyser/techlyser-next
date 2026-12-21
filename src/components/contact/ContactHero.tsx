"use client";

import { contactHero } from "@/data/contact";

import { Badge, Container, Section, SectionHeading } from "@/components/ui";
import Highlight from "@/components/ui/Highlight";

export default function ContactHero() {
  return (
    <Section className="bg-slate-50">
      <Container className="text-center">
        <Badge>{contactHero.caption}</Badge>

        <SectionHeading
          caption=""
          as="h1"
          title={
            <>
              {contactHero.title}{" "}
              <Highlight>{contactHero.titleHighlight}</Highlight>
            </>
          }
          description={contactHero.description}
        />

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {contactHero.stats.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 shadow-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </Container>
    </Section>
  );
}
