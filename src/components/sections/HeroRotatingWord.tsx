"use client";

import { useEffect, useState } from "react";
import { highlightTextClass } from "@/components/ui/Highlight";

const WORDS = ["Perform", "Convert", "Scale"] as const;
const ROTATE_MS = 2400;

type HeroRotatingWordProps = {
  className?: string;
};

export default function HeroRotatingWord({
  className = "",
}: HeroRotatingWordProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % WORDS.length);
        setVisible(true);
      }, 220);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-block ${highlightTextClass} transition-all duration-200 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
      } ${className}`}
      aria-live="polite"
    >
      {WORDS[index]}
    </span>
  );
}
