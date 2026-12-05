import type { quitoRoute } from "@/lib/site";
import { analyticsPageLocation, analyticsPageReferrer } from "@/lib/campaign-tags";

export type CommercialRouteId = typeof quitoRoute.id;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    alenGoPendingEvents?: unknown[][];
  }
}

export function initializeAnalytics(measurementId: string) {
  window.dataLayer ??= [];
  window.gtag ??= function () {
    window.dataLayer?.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    page_location: analyticsPageLocation(window.location.href),
    page_referrer: analyticsPageReferrer(document.referrer)
  });

  for (const args of window.alenGoPendingEvents ?? []) window.gtag(...args);
  delete window.alenGoPendingEvents;
}

export function trackEvent(name: string, parameters: Record<string, string>) {
  const args = ["event", name, {
    ...parameters,
    page_location: analyticsPageLocation(window.location.href),
    page_referrer: analyticsPageReferrer(document.referrer)
  }];

  if (typeof window.gtag === "function") {
    window.gtag(...args);
  } else {
    // The GA bootstrap flushes these commands after its single config call.
    (window.alenGoPendingEvents ??= []).push(args);
  }
}
