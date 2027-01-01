"use client";

import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui";
import { cta } from "@/data/cta";
import { trackConversion } from "@/lib/track-conversion";

export default function CtaButtons({ whatsappHref }: { whatsappHref: string }) {
  return (
    <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-12 sm:flex-row sm:items-center">
      <Button
        variant="primary"
        href={cta.primaryButton.href}
        className="w-full sm:w-auto"
        onClick={() =>
          trackConversion("consultation_click", { source: "cta" })
        }
      >
        {cta.primaryButton.text}
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>

      <Button
        href={whatsappHref}
        variant="bg_secondBtn"
        className="w-full sm:w-auto"
        onClick={() => trackConversion("whatsapp_click", { source: "cta" })}
      >
        <FaWhatsapp className="mr-2 h-5 w-5" />
        {cta.secondaryButton.text}
      </Button>
    </div>
  );
}
