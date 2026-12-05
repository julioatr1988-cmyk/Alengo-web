"use client";

import { useEffect, useRef } from "react";
import { trackEvent, type CommercialRouteId } from "@/lib/analytics";

export function RouteView({ routeId }: { routeId: CommercialRouteId }) {
  const previousRoute = useRef<CommercialRouteId>();

  useEffect(() => {
    if (previousRoute.current === routeId) return;
    previousRoute.current = routeId;
    trackEvent("view_route", { route_id: routeId });
  }, [routeId]);

  return null;
}

export function ContactAnalytics() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-contact-channel]");
      if (!link) return;
      const { contactChannel, contactLocation, routeId, contactAppType } = link.dataset;
      if ((contactChannel !== "whatsapp" && contactChannel !== "email") || !contactLocation) return;

      trackEvent("contact_click", {
        channel: contactChannel,
        location: contactLocation,
        ...(routeId ? { route_id: routeId } : {}),
        ...(contactAppType ? { app_type: contactAppType } : {})
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
