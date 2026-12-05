import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { AppMockup } from "@/components/AppMockup";
import { ButtonLink } from "@/components/ButtonLink";
import { quitoRoute } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#081226] text-white">
      <div className="absolute inset-0 opacity-24">
        <Image
          alt=""
          className="h-full w-full object-cover object-center"
          fill
          sizes="100vw"
          src="/assets/mockup-shirt.jpg"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#081226_0%,rgba(8,18,38,0.98)_43%,rgba(15,30,60,0.88)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/70 to-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-40" />

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
        <div className="animate-fadeUp">
          <Image
            alt="ALEN GO"
            className="h-auto w-44"
            height={210}
            priority
            sizes="176px"
            src="/assets/logo-horizontal-light.png"
            width={1503}
          />
          <h1 className="mt-7 max-w-4xl text-4xl font-black leading-[0.98] sm:text-6xl lg:text-7xl">
            Viajes puerta a puerta en Ecuador
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
            Reserva tu asiento y coordina la recogida y la llegada con compañías de transporte aliadas desde tu celular.
          </p>
          <ButtonLink className="mt-6" href={quitoRoute.href} icon={ArrowRight}>
            Ver ruta Santo Domingo – Quito
          </ButtonLink>
          <div className="mt-9 max-w-3xl overflow-hidden rounded-lg border border-white/15 bg-white shadow-premium">
            <div className="grid sm:grid-cols-2">
              <div className="p-5 text-brand-navy sm:p-6">
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-brand-orange">
                  <span aria-hidden="true" className="h-px w-6 bg-brand-orange" />
                  Pasajeros
                </p>
                <h2 className="mt-3 text-xl font-black">App para pasajeros</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Reserva rutas y coordina tu viaje desde tu celular.
                </p>
                <AppDownloadButtons
                  appType="passenger"
                  className="mt-4"
                  compact
                  location="hero"
                  tone="light"
                />
              </div>
              <div className="border-t border-white/10 bg-[#101d36] p-5 text-white sm:border-l sm:border-t-0 sm:p-6">
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-brand-orange">
                  <span aria-hidden="true" className="h-px w-6 bg-brand-orange" />
                  Choferes
                </p>
                <h2 className="mt-3 text-xl font-black">App para choferes</h2>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  Gestiona solicitudes, pasajeros y viajes asignados.
                </p>
                <AppDownloadButtons
                  appType="driver"
                  className="mt-4"
                  compact
                  location="hero"
                  tone="outline"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-white/60">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 text-brand-orange" />
              Enlaces oficiales de descarga
            </span>
            <span>Apps para pasajeros y choferes</span>
          </div>
        </div>

        <div className="relative grid place-items-center pb-10 lg:pb-0">
          <AppMockup />
        </div>
      </div>
    </section>
  );
}
