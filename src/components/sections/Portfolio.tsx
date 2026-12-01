import { portfolio } from "@/data/portfolio";

import PortfolioCard from "@/components/cards/PortfolioCard";
import PortfolioFilters from "@/components/portfolio/PortfolioFilters";

import { Container, Section, SectionHeading, Button } from "@/components/ui";

import { cta } from "@/data/cta";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

interface PortfolioProps {
  limit?: number;
  /** Use h1 on the dedicated /portfolio page; keep h2 when embedded on the homepage. */
  headingAs?: "h1" | "h2";
  /** Show Ecommerce / Web apps / CMS filters (portfolio page). */
  showFilters?: boolean;
}

export default function Portfolio({
  limit,
  headingAs = "h2",
  showFilters = false,
}: PortfolioProps) {
  const displayedProjects = limit ? portfolio.slice(0, limit) : portfolio;

  const leftProjects = displayedProjects.filter((_, index) => index % 2 === 0);
  const rightProjects = displayedProjects.filter((_, index) => index % 2 !== 0);

  return (
    <Section id="portolio" className="section-bg-grey portfolioClass">
      <Container className="portfolioClass">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <SectionHeading
              caption="PORTFOLIO"
              as={headingAs}
              title="Featured work"
              description="We help businesses grow with high-performance websites, custom web apps, and conversion-focused digital experiences across WordPress, Next.js, React, Shopify, and more. Explore projects we've delivered for brands across industries."
              align="left"
            />
          </div>

          {!showFilters ? (
            <Button href="/portfolio" variant="outline">
              Views All Projects
            </Button>
          ) : null}
        </div>

        {showFilters ? (
          <div className="mt-10">
            <PortfolioFilters />
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-12 lg:space-y-20">
              {leftProjects.map((project, index) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </div>

            <div className="space-y-12 lg:space-y-20 lg:pt-32">
              {rightProjects.map((project, index) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}

        <div className="grid">
          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Button variant="primary" href={cta.primaryButton.href}>
              {cta.primaryButton.text}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button href={cta.secondaryButton.href} variant="bg_secondBtn">
              <FaWhatsapp className="mr-2 h-5 w-5" />
              {cta.secondaryButton.text}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
