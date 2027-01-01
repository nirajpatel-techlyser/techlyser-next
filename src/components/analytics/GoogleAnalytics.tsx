import Script from "next/script";
import { Suspense } from "react";
import {
  GA_CONSENT_STORAGE_KEY,
  getGaMeasurementId,
} from "@/lib/ga";
import AnalyticsConsentBanner from "@/components/analytics/AnalyticsConsentBanner";
import GaRouteTracker from "@/components/analytics/GaRouteTracker";

/**
 * Public-site GA4 loader. Skips admin. Does not write to Neon.
 * Scrolls and outbound clicks stay with GA4 Enhanced Measurement.
 */
export default function GoogleAnalytics() {
  const measurementId = getGaMeasurementId();
  if (!measurementId) return null;

  const init = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
var consent = 'denied';
try {
  if (localStorage.getItem('${GA_CONSENT_STORAGE_KEY}') === 'granted') consent = 'granted';
} catch (e) {}
gtag('consent', 'default', {
  analytics_storage: consent,
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
});
if (!window.__TECHLYSER_GA_READY) {
  window.__TECHLYSER_GA_READY = true;
  gtag('js', new Date());
  gtag('config', '${measurementId}', {
    send_page_view: false,
    anonymize_ip: true
  });
}`;

  return (
    <>
      <Script
        id="ga-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: init }}
      />
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Suspense fallback={null}>
        <GaRouteTracker />
      </Suspense>
      <AnalyticsConsentBanner />
    </>
  );
}
