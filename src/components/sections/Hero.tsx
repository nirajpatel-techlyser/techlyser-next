import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

import { Container, Section } from "@/components/ui";
import HeroServicesBadge from "@/components/sections/HeroServicesBadge";
import HeroRotatingWord from "@/components/sections/HeroRotatingWord";
import HeroAuditSearch from "@/components/sections/HeroAuditSearch";

const avatars = [
  { initials: "AK", color: "bg-red-500" },
  { initials: "SR", color: "bg-orange-500" },
  { initials: "JM", color: "bg-emerald-500" },
  { initials: "NP", color: "bg-sky-500" },
];

export default function Hero() {
  return (
    <Section className="relative overflow-hidden bg-[#050505] !pb-12 !pt-8 text-white md:!pb-20 md:!pt-12">
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 right-0 top-0 h-[420px] select-none bg-gradient-to-b from-red-600/10 via-transparent to-transparent blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] select-none bg-[linear-gradient(to_right,#ffffff09_1px,transparent_1px),linear-gradient(to_bottom,#ffffff09_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_55%,transparent_100%)]"
      />

      <Container className="relative z-10 text-center">
        <div className="mb-5 flex justify-center md:mb-8">
          <Link
            href="/portfolio"
            className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-3.5 backdrop-blur-md transition hover:border-white/20 hover:bg-white/[0.07]"
          >
            <span className="flex -space-x-2">
              {avatars.map((avatar) => (
                <span
                  key={avatar.initials}
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-semibold text-white ring-2 ring-[#050505] ${avatar.color}`}
                >
                  {avatar.initials}
                </span>
              ))}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-white/80 sm:text-sm">
              <span className="flex items-center gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3 w-3 fill-amber-400 text-amber-400"
                  />
                ))}
              </span>
              4.9 Rating · 700+ Projects
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-white/50 transition group-hover:translate-x-0.5 group-hover:text-white" />
          </Link>
        </div>

        <h1 className="mx-auto mb-4 max-w-5xl text-balance font-heading text-[2.15rem] font-black leading-[1.05] tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Digital Experiences Built to{" "}
          <span className="relative inline-block">
            <HeroRotatingWord />
            <svg
              className="absolute -bottom-1 left-0 h-3 w-full text-red-500 opacity-40"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 5 Q 50 10 100 5"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </span>
          .
        </h1>

        <p className="mx-auto mb-6 max-w-2xl text-[15px] font-medium leading-relaxed text-white/60 md:mb-8 md:text-xl">
          We design, develop, and optimize high-performance websites and digital
          experiences that help businesses grow, deliver better user experiences,
          and stay ahead in a rapidly evolving digital landscape.
        </p>

        <HeroAuditSearch />

        <div className="mx-auto mt-6 max-w-3xl">
          <HeroServicesBadge />
        </div>
      </Container>
    </Section>
  );
}
