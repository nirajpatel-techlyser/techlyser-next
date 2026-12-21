import Image from "next/image";
import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";
import { siteConfig } from "@/lib/seo";
import { services } from "@/data/services";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/platforms", label: "Platforms" },
  { href: "/blog", label: "Blogs" },
  { href: "/contact", label: "Contact" },
  { href: "/website-growth-audit", label: "Website Growth Audit" },
];

const platforms = [
  { href: "/platforms#wordpress", label: "WordPress" },
  { href: "/platforms#nextjs", label: "Next.js" },
  { href: "/platforms#react", label: "React" },
  { href: "/platforms#angular", label: "Angular" },
  { href: "/platforms#php", label: "PHP" },
  { href: "/services/shopify", label: "Shopify" },
  { href: "/platforms#wix", label: "Wix" },
  { href: "/platforms#squarespace", label: "Squarespace" },
  { href: "/platforms#tinacms", label: "TinaCMS" },
];

const footerServiceOrder = [
  "wordpress",
  "nextjs",
  "shopify",
  "ui-ux",
  "performance",
  "seo",
] as const;

export default async function SiteFooter() {
  const settings = await getSiteSettings();
  const socials = [
    { href: settings.linkedinUrl, label: "LinkedIn" },
    { href: settings.instagramUrl, label: "Instagram" },
    { href: settings.facebookUrl, label: "Facebook" },
    { href: settings.googleUrl, label: "Google" },
  ].filter((item) => item.href);

  const orderedServices = footerServiceOrder
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));

  return (
    <footer className="border-t border-white/10 bg-black text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-14 sm:px-6 md:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label={`${siteConfig.legalName} home`}
            >
              <Image
                src="/images/TEXHLYSER_white_Logo.svg"
                alt={siteConfig.legalName}
                width={240}
                height={60}
                unoptimized
                className="site-logo h-12 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Indore-based web design & development agency. We build on
              WordPress, Next.js, React, Angular, PHP, Shopify, Wix,
              Squarespace, and TinaCMS.
            </p>
            <p className="mt-4 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-primary"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="mt-1 text-sm">
              <a href={`tel:${siteConfig.phone}`} className="hover:text-primary">
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 text-sm text-slate-400">
              {siteConfig.address.addressLocality}, Indore,{" "}
              {siteConfig.country}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Services
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {orderedServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="transition hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Company
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Platforms
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {platforms.map((platform) => (
                <li key={platform.label}>
                  <Link
                    href={platform.href}
                    className="transition hover:text-primary"
                  >
                    {platform.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          {socials.length > 0 ? (
            <ul className="flex flex-wrap gap-4 text-sm">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="hover:text-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
