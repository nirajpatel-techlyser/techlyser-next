"use client";

import { siteConfig } from "@/lib/seo";
import { trackConversion } from "@/lib/track-conversion";

export default function FooterContactLinks() {
  return (
    <>
      <p className="mt-4 text-sm">
        <a
          href={`mailto:${siteConfig.email}`}
          onClick={() => trackConversion("email_click", { source: "footer" })}
          className="hover:text-primary"
        >
          {siteConfig.email}
        </a>
      </p>
      <p className="mt-1 text-sm">
        <a
          href={`tel:${siteConfig.phone}`}
          onClick={() => trackConversion("phone_click", { source: "footer" })}
          className="hover:text-primary"
        >
          {siteConfig.phoneDisplay}
        </a>
      </p>
    </>
  );
}
