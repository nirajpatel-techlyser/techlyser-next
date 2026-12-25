"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { navigation } from "@/data/navigation";
import { trackConversion } from "@/lib/track-conversion";
import HolidayAnnouncement from "@/components/layout/HolidayAnnouncement";
import HolidayHeaderDecor from "@/components/layout/HolidayHeaderDecor";

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  // Avoid SSR/client pathname mismatch on active link classes
  const [canHighlight, setCanHighlight] = useState(false);

  useEffect(() => {
    setCanHighlight(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#050505]">
      <HolidayAnnouncement />
      <HolidayHeaderDecor />
      <div className="px-3 pb-3 pt-2 md:px-4 md:pt-3">
        <div className="mx-auto flex w-full min-w-0 max-w-5xl items-center justify-between gap-2 rounded-full border border-white/15 bg-black/60 py-2.5 pl-3 pr-2 shadow-2xl backdrop-blur-xl supports-[backdrop-filter]:bg-black/30 md:px-5 md:py-3">
          <Link
            href="/"
            className="relative z-10 flex shrink-0 items-center"
            aria-label="Techlyser Web Solutions home"
          >
            <Image
              src="/images/TEXHLYSER_white_Logo.svg"
              alt="Techlyser Web Solutions"
              width={220}
              height={54}
              priority
              unoptimized
              className="site-logo h-10 w-auto object-contain sm:h-11 md:h-12"
            />
          </Link>

          <nav className="hidden min-w-0 items-center gap-3 xl:flex xl:gap-5">
            {navigation.map((item) => {
              const isActive =
                canHighlight && isNavActive(pathname, item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative whitespace-nowrap text-sm font-medium transition hover:text-white ${
                    isActive ? "text-white" : "text-white/70"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/contact"
              onClick={() =>
                trackConversion("consultation_click", { source: "header" })
              }
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-solid-white px-3 py-2 text-[11px] font-semibold text-black transition hover:bg-white/90 sm:px-4 sm:text-sm"
            >
              Book a Free Consultation
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white xl:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="mx-auto mt-2 max-h-[calc(100dvh-8rem)] max-w-5xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0a0a0a] xl:hidden">
            <nav className="flex flex-col px-5 py-3">
              {navigation.map((item) => {
                const isActive =
                  canHighlight && isNavActive(pathname, item.href);

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-3 text-base font-medium transition hover:text-white ${
                      isActive ? "text-white" : "text-white/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/contact"
              onClick={() => {
                trackConversion("consultation_click", { source: "mobile_menu" });
                setIsOpen(false);
              }}
              className="mx-5 mb-5 flex items-center justify-center rounded-full bg-solid-white px-6 py-3 font-semibold text-black transition hover:bg-white/90"
            >
              Book a Free Consultation
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
