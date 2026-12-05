import type { Metadata } from "next";
import { site, SUPPORT_EMAIL, WHATSAPP_URL } from "@/lib/site";

export function canonicalUrl(pathname: string) {
  return new URL(pathname, site.domain).href;
}

export function pageMetadata(pathname: string, title: string, description: string): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  const url = canonicalUrl(pathname);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "es_EC",
      title: fullTitle,
      description,
      url,
      images: [{
        url: canonicalUrl("/assets/social-preview.jpg"),
        width: 1200,
        height: 630,
        alt: "ALEN GO"
      }]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [canonicalUrl("/assets/social-preview.jpg")]
    }
  };
}

const organizationId = canonicalUrl("/#organization");

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: canonicalUrl("/"),
      logo: canonicalUrl("/assets/app-logo.png"),
      description: "Plataforma tecnológica de movilidad que trabaja con compañías de transporte aliadas en Ecuador.",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "soporte",
        email: SUPPORT_EMAIL,
        telephone: `+${new URL(WHATSAPP_URL).pathname.slice(1)}`,
        areaServed: "EC",
        availableLanguage: "es"
      }
    },
    {
      "@type": "WebSite",
      "@id": canonicalUrl("/#website"),
      name: site.name,
      url: canonicalUrl("/"),
      inLanguage: "es-EC",
      publisher: { "@id": organizationId }
    }
  ]
};
