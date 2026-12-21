"use client";

import { useEffect, useState } from "react";
import { PenTool } from "lucide-react";

const TAGLINE =
  "Websites, ecommerce, and custom apps — designed and built for measurable growth.";

const TYPE_MS = 72;
const START_DELAY_MS = 600;

type AgencyExpertsTypewriterProps = {
  className?: string;
};

export default function AgencyExpertsTypewriter({
  className = "",
}: AgencyExpertsTypewriterProps) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayed(TAGLINE);
      setDone(true);
      return;
    }

    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      index += 1;
      setDisplayed(TAGLINE.slice(0, index));

      if (index < TAGLINE.length) {
        const char = TAGLINE[index - 1];
        const pause =
          char === " " ? TYPE_MS + 40 : /[,.]/.test(char) ? TYPE_MS + 180 : TYPE_MS;
        timeoutId = setTimeout(tick, pause);
      } else {
        setDone(true);
      }
    };

    timeoutId = setTimeout(tick, START_DELAY_MS);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className={`mt-4 max-w-xl sm:mt-6 ${className}`}>
      <div className="flex items-center gap-2.5 sm:gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-primary text-white shadow-[0_8px_20px_-10px_rgba(251,44,54,0.8)] sm:h-10 sm:w-10">
          <PenTool className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
        </span>
        <p className="font-heading text-lg font-semibold italic tracking-tight text-hero-fg sm:text-2xl">
          web design experts
        </p>
      </div>

      <p
        className="mt-2 min-h-11 text-xs font-normal leading-5 text-hero-fg-muted sm:mt-3 sm:min-h-13 sm:text-base sm:leading-7"
        aria-live="polite"
      >
        {displayed}
        <span
          className={`ml-0.5 inline-block h-[1.05em] w-0.5 translate-y-0.5 bg-primary align-middle ${
            done ? "animate-pulse opacity-40" : "animate-pulse opacity-100"
          }`}
          aria-hidden
        />
      </p>
    </div>
  );
}
