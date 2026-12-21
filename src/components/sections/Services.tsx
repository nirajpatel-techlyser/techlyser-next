import { services } from "@/data/services";
import ServiceCard from "@/components/cards/ServiceCard";

import { Container, Section, SectionHeading } from "@/components/ui";
import Highlight from "@/components/ui/Highlight";

const homepageOrder = [
  "wordpress",
  "nextjs",
  "shopify",
  "ui-ux",
  "performance",
  "seo",
] as const;

export default function Services() {
  const orderedServices = [...services].sort(
    (a, b) =>
      homepageOrder.indexOf(a.slug as (typeof homepageOrder)[number]) -
      homepageOrder.indexOf(b.slug as (typeof homepageOrder)[number]),
  );

  return (
    <Section id="services" className="section-bg-grey">
      <Container className="defaultClass">
        <SectionHeading
          caption="OUR SERVICES"
          title={
            <>
              Solutions That Help Your{" "}
              <Highlight>Business Grow</Highlight>
            </>
          }
          description="We design and develop high-performance websites and apps across WordPress, Next.js, React, Shopify, Angular, PHP, Wix, Squarespace, and TinaCMS — built to help businesses grow online."
        />

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
          {orderedServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
