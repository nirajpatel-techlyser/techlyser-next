"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

import { navigation } from "@/data/navigation";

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
    <header className="sticky top-0 z-50 border-b border-header-border bg-surface-dark shadow-[var(--header-shadow)]">
      <Container className="flex h-14 items-center justify-between sm:h-20">
        <Link
          href="/"
          className="relative z-10 flex shrink-0 items-center"
          aria-label="Techlyser Web Solutions home"
        >
          <Image
            src="/images/TEXHLYSER_white_Logo.svg"
            alt="Techlyser Web Solutions"
            width={180}
            height={48}
            priority
            unoptimized
            className="site-logo h-9 w-auto object-contain sm:h-10 md:h-11"
          />
        </Link>

        <nav className="hidden min-w-0 items-center gap-4 xl:flex xl:gap-6 2xl:gap-8">
          {navigation.map((item) => {
            const isActive =
              canHighlight && isNavActive(pathname, item.href);

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative whitespace-nowrap text-sm font-medium transition hover:text-primary ${
                  isActive ? "text-primary" : "text-[var(--nav-link)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="btn-brand hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-[5px] px-4 py-2.5 text-sm font-medium transition duration-300 xl:flex xl:px-6 xl:py-3"
        >
          Start Project
          <ArrowRight size={18} />
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-heading xl:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {isOpen && (
        <div className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-header-border bg-surface-dark xl:hidden">
          <nav className="flex flex-col px-6 py-4">
            {navigation.map((item) => {
              const isActive =
                canHighlight && isNavActive(pathname, item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`py-3 text-base font-medium transition hover:text-primary ${
                    isActive
                      ? "text-primary"
                      : "text-[var(--nav-link)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="btn-brand mx-6 mb-24 flex items-center justify-center gap-2 rounded-[5px] px-6 py-3 font-medium transition"
          >
            Start Project
            <ArrowRight size={18} />
          </Link>
        </div>
      )}
    </header>
  );
}
