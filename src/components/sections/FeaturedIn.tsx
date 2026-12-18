"use client";

import Image from "next/image";

const clientLogos = [
  { src: "/images/CLIENT_LOGOS/actizio.png", alt: "Actizio" },
  { src: "/images/CLIENT_LOGOS/baby-sleep-magic.png", alt: "Baby Sleep Magic" },
  { src: "/images/CLIENT_LOGOS/innosupps.png", alt: "Innosupps" },
  { src: "/images/CLIENT_LOGOS/liv-body.png", alt: "Liv Body" },
  { src: "/images/CLIENT_LOGOS/lunalus.png", alt: "Lunalus" },
  { src: "/images/CLIENT_LOGOS/matetea.png", alt: "Mate Tea" },
  { src: "/images/CLIENT_LOGOS/motherly.png", alt: "Motherly" },
  { src: "/images/CLIENT_LOGOS/omg.png", alt: "OMG" },
  { src: "/images/CLIENT_LOGOS/rip.png", alt: "RIP" },
  { src: "/images/CLIENT_LOGOS/trubrain.png", alt: "TruBrain" },
  { src: "/images/CLIENT_LOGOS/waitgrace.png", alt: "Waltgrace" },
] as const;

function LogoTrack({ suffix }: { suffix: string }) {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20">
      {clientLogos.map((logo) => (
        <div
          key={`${logo.alt}-${suffix}`}
          className="relative flex h-14 w-44 shrink-0 items-center justify-center sm:h-16 sm:w-52 lg:h-[4.5rem] lg:w-60"
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            fill
            unoptimized
            sizes="(max-width: 1024px) 200px, 280px"
            className="object-contain brightness-0 contrast-125"
          />
        </div>
      ))}
    </div>
  );
}

export default function FeaturedIn() {
  return (
    <section className="keep-light border-y border-slate-200/80 bg-[#f6f4ef]">
      <div className="relative mx-auto max-w-[90rem] overflow-hidden px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-9">
        <p className="text-on-light mb-3 text-center text-xs font-medium uppercase tracking-[0.16em] sm:hidden">
          Featured In
        </p>
        <div className="overflow-hidden sm:pl-[10.5rem] lg:pl-[12.5rem]">
          <div
            className="logo-marquee"
            style={{
              animation: "logo-marquee-scroll 20s linear infinite",
            }}
          >
            <LogoTrack suffix="a" />
            <LogoTrack suffix="b" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden items-center pl-4 sm:flex sm:pl-6 lg:pl-8">
          <div className="relative flex h-full items-center bg-[#f6f4ef] pr-4 sm:pr-6">
            <p className="text-on-light whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] sm:text-sm">
              Featured In
            </p>
            <div
              aria-hidden
              className="absolute inset-y-0 left-full w-10 bg-gradient-to-r from-[#f6f4ef] via-[#f6f4ef]/80 to-transparent sm:w-14"
            />
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f6f4ef] to-transparent sm:w-16"
        />
      </div>
    </section>
  );
}
