"use client";

import { useMemo, useState } from "react";
import PortfolioCard from "@/components/cards/PortfolioCard";
import {
  portfolio,
  portfolioFilters,
  type PortfolioPillar,
} from "@/data/portfolio";

type FilterId = "all" | PortfolioPillar;

export default function PortfolioFilters() {
  const [active, setActive] = useState<FilterId>("all");

  const filtered = useMemo(() => {
    if (active === "all") return portfolio;
    return portfolio.filter((item) => item.pillar === active);
  }, [active]);

  const leftProjects = filtered.filter((_, index) => index % 2 === 0);
  const rightProjects = filtered.filter((_, index) => index % 2 !== 0);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {portfolioFilters.map((filter) => {
          const isActive = active === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActive(filter.id)}
              className={`rounded-[5px] px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-primary text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-[5px] border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-slate-600">
          More {active} projects coming soon.{" "}
          <a href="/contact" className="font-medium text-primary underline">
            Tell us what you need
          </a>
          .
        </p>
      ) : (
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-12 lg:space-y-20">
            {leftProjects.map((project, index) => (
              <PortfolioCard key={project.id} project={project} index={index} />
            ))}
          </div>
          <div className="space-y-12 lg:space-y-20 lg:pt-32">
            {rightProjects.map((project, index) => (
              <PortfolioCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
