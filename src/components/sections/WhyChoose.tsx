import BenefitCard from "@/components/cards/BenefitCard";

import { Container, Section, SectionHeading } from "@/components/ui";
import Highlight from "@/components/ui/Highlight";

import { benefits } from "@/data/benefits";

export default function WhyChoose() {
  return (
    <Section id="why-choose" className="section-bg-grey">
      <Container>
        <SectionHeading
          caption="WHY CHOOSE TECHLYSER"
          title={
            <>
              A website that helps customers{" "}
              <Highlight>choose your business</Highlight>
            </>
          }
          description="If you need a new website, a redesign, or a store that is easier to use, we build it around your visitors: clear information, fast pages, and a simple way to contact you."
        />

        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.id} benefit={benefit} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
