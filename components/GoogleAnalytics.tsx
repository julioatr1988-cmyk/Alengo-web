"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { initializeAnalytics } from "@/lib/analytics";
import { hasUntrustedSiteSearch } from "@/lib/campaign-tags";

const measurementId = "G-FSPZN915CB";

export function GoogleAnalytics() {
  const pathname = usePathname();
  const initialized = useRef(false);
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    // Enhanced Measurement reads search terms from the browser URL, not page_location.
    if (initialized.current || hasUntrustedSiteSearch(window.location.href)) return;
    initialized.current = true;
    initializeAnalytics(measurementId);
    setConfigured(true);
  }, [pathname]);

  return configured ? (
    <Script
      id="google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
    />
  ) : null;
}
