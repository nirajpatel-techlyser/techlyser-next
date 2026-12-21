"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  HOLIDAY_HEADER_ENDS_AT,
  isHolidayHeaderActive,
} from "@/lib/seasonal-header";

function formatRemaining(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `Ends in ${days}d ${hours}h ${minutes}m ${seconds}s`;
}

export default function HolidayAnnouncement() {
  const [active, setActive] = useState(isHolidayHeaderActive);
  const [remaining, setRemaining] = useState("Ends in …");

  useEffect(() => {
    const tick = () => {
      const ms = Date.parse(HOLIDAY_HEADER_ENDS_AT) - Date.now();
      setActive(ms > 0);
      setRemaining(formatRemaining(ms));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!active) return null;

  return (
    <Link
      href="/contact"
      className="flex h-8 items-center justify-center gap-2 whitespace-nowrap bg-gradient-to-r from-red-950 via-neutral-950 to-emerald-950 px-3 text-[11px] font-medium text-white sm:gap-3 sm:text-sm md:h-9"
    >
      <span className="font-bold">🎄 New Year: Free consultation</span>
      <span className="hidden text-white/80 sm:inline">· Reply within 24 hours</span>
      <span className="font-medium text-emerald-300">{remaining}</span>
      <span className="font-medium">Contact →</span>
    </Link>
  );
}
