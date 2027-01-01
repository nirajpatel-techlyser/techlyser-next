"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import type { FaqItem } from "@/data/faq";

const URL_PATTERN = /(https:\/\/techlyser\.com\/[a-z0-9-]+)/g;

function FaqAnswer({ text }: { text: string }) {
  const parts = text.split(URL_PATTERN);

  return (
    <>
      {parts.map((part, index) => {
        if (!part.startsWith("https://techlyser.com/")) {
          return <span key={`${part}-${index}`}>{part}</span>;
        }

        const href = part.replace("https://techlyser.com", "");
        return (
          <Link
            key={`${part}-${index}`}
            href={href}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {part}
          </Link>
        );
      })}
    </>
  );
}

interface FaqCardProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  variant?: "light" | "dark";
}

export default function FaqCard({
  item,
  isOpen,
  onToggle,
  variant = "light",
}: FaqCardProps) {
  const Icon = item.icon;
  const isDark = variant === "dark";

  return (
    <div
      className={`border-b transition-colors duration-300 last:border-b-0 ${
        isDark
          ? isOpen
            ? "border-white/10 bg-white/5"
            : "border-white/10 bg-background"
          : isOpen
            ? "keep-light border-slate-200 bg-primary-soft"
            : "keep-light border-slate-200 bg-white"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-start gap-2.5 px-3.5 py-3.5 text-left sm:gap-5 sm:px-8 sm:py-6"
      >
        <span
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors duration-300 sm:h-10 sm:w-10 sm:rounded-lg ${
            isDark
              ? isOpen
                ? "border-primary bg-primary/15 text-primary"
                : "border-white/15 text-slate-400"
              : isOpen
                ? "border-primary bg-primary-soft text-primary"
                : "border-slate-200 text-slate-500"
          }`}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
        </span>

        <span
          className={`min-w-0 flex-1 text-sm font-semibold leading-snug sm:text-lg ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          {item.question}
        </span>

        <span
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:h-9 sm:w-9 ${
            isDark
              ? isOpen
                ? "bg-primary text-white"
                : "bg-white/10 text-slate-400"
              : isOpen
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-500"
          }`}
        >
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 sm:h-4 sm:w-4 ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden
          />
        </span>
      </button>

      <p
        className={`px-3.5 pb-4 pl-[3.35rem] text-xs leading-5 sm:px-8 sm:pb-6 sm:pl-[4.75rem] sm:text-base sm:leading-7 ${
          isOpen ? "" : "hidden"
        } ${isDark ? "text-slate-300" : "text-slate-600"}`}
      >
        <FaqAnswer text={item.answer} />
      </p>
    </div>
  );
}
