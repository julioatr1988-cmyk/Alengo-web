import Image from "next/image";
import Link from "next/link";
import { ArrowLeftRight, ChevronDown, MapPin, MessageCircle, ShieldCheck, Smartphone, TicketCheck } from "lucide-react";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { RouteView } from "@/components/CommercialAnalytics";
import { JsonLd } from "@/components/JsonLd";
import { canonicalUrl, pageMetadata } from "@/lib/seo";
import { quitoRoute, ROUTE_PRICING_NOTE, WHATSAPP_URL } from "@/lib/site";

const routeTitle = "Viajes puerta a puerta entre Santo Domingo y Quito";
const routeSupportUrl = WHATSAPP_URL + "?text=" + encodeURIComponent(
  "Hola ALEN GO, tengo una consulta sobre los viajes entre Santo Domingo y Quito."
);

export const metadata = pageMetadata(
  quitoRoute.href,
  "Viaje puerta a puerta Santo Domingo – Quito",
  "Viaja entre Santo Domingo y Quito en ambos sentidos. Tarifa base: " + quitoRoute.price +
    " por pasajero. Consulta horarios, elige tu asiento y reserva en ALEN GO."
);

const breadcrumbs = [
  { name: "Inicio", href: "/" },
  { name: "Rutas y precios", href: "/rutas-y-precios" },
  { name: "Santo Domingo – Quito", href: quitoRoute.href }
];

const steps = [
  {
    icon: Smartphone,
    title: "Consulta horarios y cupos",
    text: "Abre la app de pasajeros, elige el sentido de tu viaje y revisa las opciones disponibles para tu fecha."
  },
  {
    icon: TicketCheck,
    title: "Elige tu asiento",
    text: "Elige tu asiento entre las opciones de la app e indica los puntos de recogida y llegada. La selección está sujeta a confirmación."
  },
  {
    icon: MapPin,
    title: "Revisa el total y reserva",
    text: "Verifica los datos del viaje y el valor, incluidos los recargos que correspondan, antes de confirmar."
  }
];

const questions = [
  {
    question: "¿Cuál es el precio base del viaje?",
    answer: "La tarifa base es de " + quitoRoute.price + " por pasajero. El total puede variar según los puntos de recogida o destino."
  },
  {
    question: "¿Cómo consulto los horarios disponibles?",
    answer: "Selecciona el trayecto y la fecha en la app ALEN GO para pasajeros. Allí puedes revisar los horarios y cupos disponibles."
  },
  {
    question: "¿Cómo reservo mi asiento?",
    answer: "Elige un viaje e indica tu preferencia de asiento y tus puntos de recogida y llegada. Revisa el total en la app antes de confirmar."
  },
  {
    question: "¿Puedo viajar en ambos sentidos?",
    answer: "Sí. Puedes consultar opciones de Santo Domingo a Quito y de Quito a Santo Domingo. Elige tu origen y destino en la app."
  },
  {
    question: "¿Puede cambiar el precio según el punto de recogida?",
    answer: "Sí. Algunos sectores, puntos de recogida o destinos pueden tener un recargo. El valor correspondiente se muestra antes de confirmar la reserva."
  },
  {
    question: "¿Por qué se solicita verificar la identidad?",
    answer: "La verificación ayuda a reducir el riesgo de suplantación. Si se solicita, presenta la cédula y la selfie con la cédula únicamente en el flujo de la app."
  },
  {
    question: "¿Dónde descargo la app para Android o iPhone?",
    answer: "Usa los enlaces oficiales de Google Play o App Store de esta página. Ambos llevan a la app ALEN GO para pasajeros."
  }
];

const textLink = "inline-flex min-h-11 items-center font-semibold text-brand-navy underline decoration-amber-600 decoration-2 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600";

export default function QuitoRoutePage() {
  return (
    <main>
      <RouteView routeId={quitoRoute.id} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": canonicalUrl(quitoRoute.href + "#breadcrumb"),
        itemListElement: breadcrumbs.map(({ name, href }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: canonicalUrl(href)
        }))
      }} />

      <section className="bg-brand-navy text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <nav aria-label="Ruta de navegación" className="border-b border-white/15 py-2">
            <ol className="flex flex-wrap items-center gap-x-2 text-xs text-white/80 sm:text-sm">
              {breadcrumbs.map(({ href, name }, index) => (
                <li className="flex items-center gap-2" key={href}>
                  {index > 0 && <span aria-hidden="true" className="text-white/55">/</span>}
                  {href === quitoRoute.href ? (
                    <span aria-current="page">{name}</span>
                  ) : (
                    <Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange" href={href}>{name}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid gap-7 py-9 sm:gap-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-14 lg:py-16">
            <div>
              <p className="text-sm font-bold text-brand-orange">Viajes para pasajeros · Ecuador</p>
              <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{routeTitle}</h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
                Reserva tu asiento desde la app ALEN GO y coordina la recogida y la llegada con compañías de transporte aliadas.
              </p>
            </div>
            <div id="descargar-app" className="scroll-mt-20 border-t border-white/20 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/80">
                {quitoRoute.from} <ArrowLeftRight aria-label="en ambos sentidos" className="h-4 w-4 text-brand-orange" role="img" /> {quitoRoute.to}
              </p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <strong className="text-3xl font-black text-brand-orange">{quitoRoute.price}</strong>
                <span className="text-sm text-white/80">tarifa base por pasajero</span>
              </p>
              <p className="mt-2 text-sm leading-6 text-white/80">{ROUTE_PRICING_NOTE}</p>
              <p className="mt-5 text-sm font-semibold">Descarga la app de pasajeros</p>
              <AppDownloadButtons appType="passenger" className="mt-1" compact location="hero" routeId={quitoRoute.id} tone="outline" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="reserva" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black" id="reserva">Cómo reservar tu viaje</h2>
          <ol className="mt-6 grid gap-5 sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li className="border-t border-slate-200 pt-5" key={title}>
                <div className="flex items-center gap-3 font-bold text-amber-800">
                  <Icon aria-hidden="true" className="h-5 w-5" /> 0{index + 1}
                </div>
                <h3 className="mt-3 text-lg font-black">{title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-700">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="app-pasajeros" className="scroll-mt-20 bg-brand-mist py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-9 px-5 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <Image alt="" className="rounded-lg" height={52} src="/assets/app-logo.png" unoptimized width={52} />
            <h2 className="mt-4 scroll-mt-24 text-3xl font-black" id="app-pasajeros">ALEN GO para pasajeros</h2>
            <p className="mt-3 text-base leading-7 text-slate-700">Consulta los horarios de Santo Domingo a Quito o de Quito a Santo Domingo. Selecciona un asiento y reserva desde tu celular.</p>
            <AppDownloadButtons appType="passenger" className="mt-4" compact location="route_page" routeId={quitoRoute.id} tone="light" />
            <a
              className={textLink + " mt-2 gap-2"}
              data-contact-app-type="passenger"
              data-contact-channel="whatsapp"
              data-contact-location="route_page"
              data-route-id={quitoRoute.id}
              href={routeSupportUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5 shrink-0" /> Consultar por WhatsApp
            </a>
          </div>
          <div className="border-t border-slate-300 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <ShieldCheck aria-hidden="true" className="h-8 w-8 text-amber-800" />
            <h2 className="mt-4 text-2xl font-black">Verificación de identidad</h2>
            <p className="mt-3 text-base leading-7 text-slate-700">
              La app puede solicitar una cédula y una selfie con la cédula para validar la identidad y ayudar a prevenir suplantaciones. Comparte estos documentos solo dentro del proceso de verificación de la app, no en esta web ni por WhatsApp.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5">
              <Link className={textLink} href="/politica-de-privacidad">Política de Privacidad</Link>
              <Link className={textLink} href="/terminos-de-uso">Términos de Uso</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="preguntas" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black" id="preguntas">Preguntas sobre el viaje</h2>
          <div className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
            {questions.map(({ question, answer }) => (
              <details className="group" key={question}>
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-base leading-7 text-slate-700">{answer}</p>
              </details>
            ))}
          </div>
          <Link className={textLink + " mt-5"} href="/rutas-y-precios">Ver tarifas de otras rutas</Link>
        </div>
      </section>
    </main>
  );
}
