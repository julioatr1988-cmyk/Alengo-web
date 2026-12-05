import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ContactAnalytics } from "@/components/CommercialAnalytics";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Navbar } from "@/components/Navbar";
import { site } from "@/lib/site";
import "./globals.css";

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
        <GoogleAnalytics />
        <ContactAnalytics />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
