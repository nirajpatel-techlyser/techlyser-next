"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import FaqCard from "@/components/cards/FaqCard";
import { Button, Container, SectionHeading, Section } from "@/components/ui";
import { faqItems, faqSectionMeta, type FaqItem } from "@/data/faq";

interface FAQProps {
  items?: FaqItem[];
  category?: string;
  variant?: "light" | "dark";
}

export default function FAQ({ items, category, variant = "light" }: FAQProps) {
  const [openId, setOpenId] = useState<number | null>(null);
  const isDark = variant === "dark";

  const data =
    items ??
    (category
      ? faqItems.filter((item) => item.category === category)
      : faqItems);

  const toggleItem = (id: number) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <Section
      id="faq"
      className={isDark ? "bg-surface-dark text-white" : "section-bg-grey"}
    >
      <Container>
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center lg:gap-10">
          <div className="max-w-3xl">
            <SectionHeading
              caption="FAQ"
              captionClassName={isDark ? "text-white/70" : undefined}
              title={
                <>
                  {faqSectionMeta.title}{" "}
                  <span className={isDark ? "text-white" : "text-primary"}>
                    {faqSectionMeta.titleHighlight}
                  </span>
                </>
              }
              titleClassName={isDark ? "!text-white" : undefined}
              description={faqSectionMeta.description}
              descriptionClassName={isDark ? "!text-slate-400" : undefined}
              align="left"
            />
          </div>

          <Button
            href="/portfolio"
            variant="outline"
            className={`self-start text-sm ${
              isDark
                ? "border-white/20 bg-transparent text-white hover:bg-white/10"
                : ""
            }`}
          >
            Views All Projects
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Button>
        </div>

        <div
          className={`mt-6 overflow-hidden rounded-xl border shadow-sm sm:mt-10 sm:rounded-2xl lg:mt-14 ${
            isDark
              ? "border-white/10 bg-black"
              : "border-slate-200 bg-white"
          }`}
        >
          {data.map((item) => (
            <FaqCard
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => toggleItem(item.id)}
              variant={variant}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
