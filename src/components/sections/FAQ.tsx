"use client";

import { useState } from "react";

import FaqCard from "@/components/cards/FaqCard";
import { Container, SectionHeading, Section } from "@/components/ui";
import Highlight from "@/components/ui/Highlight";
import { faqItems, faqSectionMeta, type FaqItem } from "@/data/faq";

interface FAQProps {
  items?: FaqItem[];
  category?: string;
}

export default function FAQ({ items, category }: FAQProps) {
  const [openId, setOpenId] = useState<number | null>(null);

  const data =
    items ??
    (category
      ? faqItems.filter((item) => item.category === category)
      : faqItems);

  const toggleItem = (id: number) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <Section id="faq" className="bg-surface-dark text-white">
      <Container>
        <SectionHeading
          caption="FAQ"
          captionClassName="text-primary"
          title={
            <>
              {faqSectionMeta.title}{" "}
              <Highlight>{faqSectionMeta.titleHighlight}</Highlight>
            </>
          }
          titleClassName="text-white!"
          description={faqSectionMeta.description}
          descriptionClassName="text-slate-400!"
          align="center"
        />

        <div className="mt-6 overflow-hidden rounded-xl border border-white/15 bg-background shadow-sm sm:mt-10 sm:rounded-2xl lg:mt-14">
          {data.map((item) => (
            <FaqCard
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => toggleItem(item.id)}
              variant="dark"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
