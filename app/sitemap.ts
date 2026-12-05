import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";
import { quitoRoute } from "@/lib/site";

const routes = [
  "/",
  "/servicios",
  "/rutas-y-precios",
  quitoRoute.href,
  "/encomiendas",
  "/traslados-aeropuerto",
  "/terminos-de-uso",
  "/politica-de-privacidad",
  "/politica-de-tratamiento-de-datos",
  "/proteccion-de-datos",
  "/contacto"
];

const lastModifiedByRoute: Record<string, string> = {
  "/": "2026-12-05",
  "/servicios": "2026-12-05",
  "/rutas-y-precios": "2026-12-05",
  [quitoRoute.href]: "2026-12-05",
  "/encomiendas": "2026-12-05",
  "/traslados-aeropuerto": "2026-12-05",
  "/contacto": "2026-12-05",
  "/politica-de-privacidad": "2026-11-21",
  "/terminos-de-uso": "2026-10-24"
};

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: canonicalUrl(route),
    lastModified: lastModifiedByRoute[route]
  }));
}
