import { FaShopify, FaWordpress, FaReact, FaAngular, FaPhp } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

const items = [
  {
    label: "WordPress",
    shortLabel: "WP",
    Icon: FaWordpress,
    color: "#21759b",
  },
  {
    label: "Next.js",
    shortLabel: "Next",
    Icon: SiNextdotjs,
    color: "#ffffff",
  },
  {
    label: "React",
    shortLabel: "React",
    Icon: FaReact,
    color: "#61dafb",
  },
  {
    label: "Shopify",
    shortLabel: "Shopify",
    Icon: FaShopify,
    color: "#95BF47",
  },
  {
    label: "Angular",
    shortLabel: "Angular",
    Icon: FaAngular,
    color: "#dd0031",
  },
  {
    label: "PHP",
    shortLabel: "PHP",
    Icon: FaPhp,
    color: "#777bb4",
  },
] as const;

export default function HeroServicesBadge() {
  return (
    <div className="hero-services-badge relative flex w-full min-w-0 max-w-full flex-wrap items-center gap-x-1 gap-y-1 rounded-[5px] border border-white/12 bg-white/6 p-1 shadow-[0_0_0_1px_rgba(255,84,0,0.08),0_12px_40px_-20px_rgba(255,84,0,0.45)] backdrop-blur-md sm:gap-x-1.5 sm:p-1.5">
      <span
        aria-hidden
        className="hero-services-badge-sheen pointer-events-none absolute inset-0 overflow-hidden rounded-[5px]"
      />
      <span className="relative flex shrink-0 items-center gap-1 rounded-sm bg-primary/15 px-1.5 py-1 sm:gap-1.5 sm:px-2.5 sm:py-1.5">
        <span className="relative flex h-1 w-1 sm:h-1.5 sm:w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex h-1 w-1 rounded-full bg-primary sm:h-1.5 sm:w-1.5" />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary sm:text-[10px] sm:tracking-[0.14em]">
          Agency
        </span>
      </span>

      {items.map(({ label, shortLabel, Icon, color }, index) => (
        <span key={label} className="relative flex shrink-0 items-center gap-0.5">
          {index > 0 && (
            <span
              aria-hidden
              className="mx-0.5 hidden h-3 w-px bg-white/15 sm:block"
            />
          )}
          <span className="inline-flex items-center gap-1 rounded-sm px-1.5 py-1 text-xs font-medium leading-none text-hero-fg transition hover:bg-white/8 sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-sm">
            <Icon
              className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
              style={{ color }}
              aria-hidden
            />
            <span className="sm:hidden">{shortLabel}</span>
            <span className="hidden sm:inline">{label}</span>
          </span>
        </span>
      ))}
    </div>
  );
}
