"use client";

import { useEffect, useState } from "react";
import {
  HOLIDAY_HEADER_ENDS_AT,
  isHolidayHeaderActive,
} from "@/lib/seasonal-header";

const BULB_COLORS = [
  "bg-red-500",
  "bg-amber-300",
  "bg-emerald-400",
  "bg-sky-400",
] as const;

const BULBS = Array.from({ length: 32 }, (_, index) => ({
  color: BULB_COLORS[index % BULB_COLORS.length],
  delay: `${(index % 4) * 250}ms`,
}));

export default function HolidayHeaderDecor() {
  const [active, setActive] = useState(isHolidayHeaderActive);

  useEffect(() => {
    const sync = () => setActive(isHolidayHeaderActive());
    sync();
    const remaining = Date.parse(HOLIDAY_HEADER_ENDS_AT) - Date.now();
    if (remaining <= 0) return;
    const timer = window.setTimeout(sync, remaining + 250);
    return () => window.clearTimeout(timer);
  }, []);

  if (!active) return null;

  return (
    <div className="relative bg-header-bg" aria-hidden="true">
      <div className="pointer-events-none flex justify-between overflow-hidden border-t border-white/20 px-3">
        {BULBS.map((bulb, index) => (
          <span
            key={index}
            className={`holiday-bulb h-2 w-1.5 shrink-0 rounded-b-full odd:hidden motion-safe:animate-pulse md:h-2.5 md:odd:block ${bulb.color}`}
            style={{ animationDelay: bulb.delay }}
          />
        ))}
      </div>
    </div>
  );
}
