"use client";

import { useEffect, useState } from "react";
import { isHolidayHeaderActive } from "@/lib/seasonal-header";

const COLORS = ["#fb2c36", "#ff6568", "#ff8b1a", "#fcd34d", "#34d399", "#38bdf8"];

const DOTS = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 5.4 + 4) % 100}%`,
  delay: `${(index % 9) * 0.55}s`,
  duration: `${8 + (index % 5) * 1.2}s`,
  size: index % 3 === 0 ? 6 : 4,
  color: COLORS[index % COLORS.length],
}));

export default function SiteConfetti() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isHolidayHeaderActive());
  }, []);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[45] overflow-hidden"
      aria-hidden="true"
    >
      <style>{`
        @keyframes site-confetti-fall {
          0% { transform: translate3d(0, -16px, 0); opacity: 0; }
          10% { opacity: 0.95; }
          100% { transform: translate3d(10px, 105vh, 0); opacity: 0.15; }
        }
      `}</style>
      {DOTS.map((dot, index) => (
        <span
          key={index}
          className="site-confetti-dot absolute top-0 rounded-full"
          style={{
            left: dot.left,
            width: dot.size,
            height: dot.size,
            background: dot.color,
            animationName: "site-confetti-fall",
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationDelay: dot.delay,
            animationDuration: dot.duration,
          }}
        />
      ))}
    </div>
  );
}
