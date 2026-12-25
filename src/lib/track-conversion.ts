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

/** Records enquiry actions for Meta Pixel. Safe if the pixel is blocked. */
export function trackConversion(
  name: ConversionName,
  details?: Record<string, string>,
) {
  if (typeof window === "undefined") return;

  try {
    window.fbq?.("trackCustom", name, details || {});
    if (name === "contact_submit" || name === "audit_request") {
      window.fbq?.("track", "Lead", { content_name: name, ...details });
    }
    if (name === "whatsapp_click" || name === "phone_click" || name === "email_click") {
      window.fbq?.("track", "Contact", { content_name: name, ...details });
    }
  } catch {
    // Tracking must never block an enquiry.
  }
}
