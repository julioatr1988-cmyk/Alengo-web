import type { quitoRoute } from "@/lib/site";

export type CommercialRouteId = typeof quitoRoute.id;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    alenGoPendingEvents?: unknown[][];
  }
}

export function trackEvent(name: string, parameters: Record<string, string>) {
  const args = ["event", name, {
    ...parameters,
    page_location: location.origin + location.pathname
  }];

  if (typeof window.gtag === "function") {
    window.gtag(...args);
  } else {
    // The GA bootstrap flushes these commands after its single config call.
    (window.alenGoPendingEvents ??= []).push(args);
  }
}
