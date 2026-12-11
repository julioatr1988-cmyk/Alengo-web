import { legalLinks, navItems, quitoRoute } from "@/lib/site";

// Only publish reviewed, shared labels. Never register per-person identifiers.
const sourceMedia: Readonly<Record<string, readonly string[]>> = {
  google: ["cpc", "paid_search", "organic", "referral"],
  meta: ["paid_social"],
  facebook: ["paid_social", "social", "organic_social", "referral", "cpc"],
  instagram: ["paid_social", "social", "organic_social", "referral", "cpc"],
  whatsapp: ["messaging", "social", "referral"],
  radio_colorado: ["radio", "qr", "referral"],
  qr: ["qr", "offline"],
  "chatgpt.com": ["referral"],
  chatgpt: ["referral"]
};

type Campaign = { id: string; content: readonly string[] };

const christmasCampaign = "navidad_asiento_verificacion";

const campaigns: Readonly<Record<string, Campaign>> = {
  [christmasCampaign]: { id: "ag_navidad_pasajeros", content: ["android", "ios"] },
  pasajeros_sd_quito: { id: "ag_sd_quito", content: ["ruta", "precio", "marca"] },
  pasajeros_rutas_ec: { id: "ag_rutas_ec", content: ["ruta", "precio", "marca", "publicacion", "historia"] },
  descarga_pasajeros: { id: "ag_descarga", content: ["publicacion", "historia", "mensaje", "afiche", "cuna"] }
};

const publicPaths = new Set([
  ...navItems.map(({ href }) => href),
  ...legalLinks.map(({ href }) => href),
  quitoRoute.href,
  "/registroexitoso"
]);

const siteSearchKeys = ["q", "s", "search", "query", "keyword"];

export function hasUntrustedSiteSearch(href: string) {
  const { searchParams } = new URL(href);
  return siteSearchKeys.some((key) => searchParams.has(key));
}

function singleValue(params: URLSearchParams, key: string) {
  const values = params.getAll(key);
  return values.length === 1 ? values[0] : "";
}

function ownValue<T>(record: Readonly<Record<string, T>>, key: string): T | undefined {
  return Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
}

export function analyticsPageLocation(href: string) {
  const input = new URL(href);
  const path = input.pathname.replace(/\/$/, "") || "/";
  const output = new URL(publicPaths.has(path) ? path : "/404", input.origin);
  const source = singleValue(input.searchParams, "utm_source");
  const media = ownValue(sourceMedia, source);
  if (!media) return output.href;

  output.searchParams.set("utm_source", source);
  const medium = singleValue(input.searchParams, "utm_medium");
  if (media.includes(medium)) output.searchParams.set("utm_medium", medium);

  const name = singleValue(input.searchParams, "utm_campaign");
  const id = singleValue(input.searchParams, "utm_id");
  const match = input.searchParams.has("utm_campaign")
    ? ownValue(campaigns, name)
    : Object.values(campaigns).find((campaign) => campaign.id === id);

  if (match) {
    if (name) output.searchParams.set("utm_campaign", name);
    if (id === match.id) output.searchParams.set("utm_id", id);
    const content = singleValue(input.searchParams, "utm_content");
    if (match.content.includes(content)) output.searchParams.set("utm_content", content);
  }
  return output.href;
}

// Google Play accepts an encoded referrer. Only forward the reviewed passenger campaign.
export function passengerPlayHref(storeHref: string, landingHref: string) {
  const landing = new URL(analyticsPageLocation(landingHref));
  const params = landing.searchParams;
  if (
    landing.pathname !== quitoRoute.href ||
    params.get("utm_source") !== "meta" ||
    params.get("utm_medium") !== "paid_social" ||
    params.get("utm_campaign") !== christmasCampaign
  ) return storeHref;

  const listing = new URL(storeHref);
  listing.searchParams.set("referrer", params.toString());
  return listing.href;
}

export function analyticsPageReferrer(referrer: string) {
  if (!referrer) return "";
  const url = new URL(referrer);
  return url.protocol === "https:" || url.protocol === "http:" ? url.origin : "";
}
