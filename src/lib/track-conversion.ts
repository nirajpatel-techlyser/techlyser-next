import { trackGaEvent } from "@/lib/ga";

type ConversionName =
  | "audit_request"
  | "consultation_click"
  | "contact_submit"
  | "whatsapp_click"
  | "email_click"
  | "phone_click";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const GA_EVENT_BY_CONVERSION: Record<ConversionName, string> = {
  contact_submit: "generate_lead",
  audit_request: "generate_lead",
  whatsapp_click: "whatsapp_click",
  consultation_click: "cta_click",
  email_click: "cta_click",
  phone_click: "cta_click",
};

/** Records enquiry actions for Meta Pixel and GA4. Never sends form fields. */
export function trackConversion(
  name: ConversionName,
  details?: Record<string, string>,
) {
  if (typeof window === "undefined") return;

  const safeDetails: Record<string, string> = {};
  if (details?.source) safeDetails.source = details.source;
  if (name === "whatsapp_click") safeDetails.method = "whatsapp";
  else if (details?.method) safeDetails.method = details.method;
  if (details?.cta) safeDetails.cta = details.cta;

  try {
    window.fbq?.("trackCustom", name, {
      source: safeDetails.source,
    });
    if (name === "contact_submit" || name === "audit_request") {
      window.fbq?.("track", "Lead", { content_name: name, source: safeDetails.source });
    }
    if (name === "whatsapp_click" || name === "phone_click" || name === "email_click") {
      window.fbq?.("track", "Contact", { content_name: name, source: safeDetails.source });
    }
  } catch {
    // Tracking must never block an enquiry.
  }

  try {
    trackGaEvent(GA_EVENT_BY_CONVERSION[name], safeDetails);
  } catch {
    // GA must never block an enquiry.
  }
}
