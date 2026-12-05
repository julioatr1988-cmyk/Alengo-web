import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { ContactAnalytics } from "@/components/CommercialAnalytics";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { site } from "@/lib/site";
import "./globals.css";

const googleAnalyticsId = "G-FSPZN915CB";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: site.title,
    template: "%s | ALEN GO"
  },
  description: site.description,
  applicationName: "ALEN GO",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F1E3C"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-EC">
      <body className="min-h-screen antialiased">
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            // No route uses query parameters to render content. Keep only
            // recognized campaign tags and opaque ad click IDs for attribution.
            var url = new URL(location.href);
            var allowedTags = {
              utm_source: ['google'],
              utm_medium: ['cpc'],
              utm_campaign: ['pasajeros_sd_quito'],
              utm_content: ['ruta', 'precio', 'marca']
            };
            var clickIds = /^(gclid|gbraid|wbraid)$/;
            Array.from(url.searchParams.keys()).forEach(function(key) {
              var values = url.searchParams.getAll(key);
              var value = values[0];
              var allowed = Object.prototype.hasOwnProperty.call(allowedTags, key)
                && allowedTags[key].includes(value);
              if (values.length !== 1 || (!allowed && !(clickIds.test(key) && /^[A-Za-z0-9_-]{10,200}$/.test(value)))) {
                url.searchParams.delete(key);
              }
            });
            url.hash = '';
            if (url.search !== location.search) {
              history.replaceState(history.state, '', url.pathname + url.search + location.hash);
            }
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', '${googleAnalyticsId}', {
              page_location: url.href,
              page_referrer: document.referrer ? new URL(document.referrer).origin : ''
            });
            (window.alenGoPendingEvents || []).forEach(function(args){window.gtag.apply(window, args);});
            delete window.alenGoPendingEvents;
          `}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <ContactAnalytics />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
