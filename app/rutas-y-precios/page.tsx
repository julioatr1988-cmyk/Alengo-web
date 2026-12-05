import { RouteCard } from "@/components/Cards";
import { ContactPanel } from "@/components/ContactPanel";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { pageMetadata } from "@/lib/seo";
import { ROUTE_PRICING_NOTE, quitoRoute, routes } from "@/lib/site";

export const metadata = pageMetadata(
  "/rutas-y-precios",
  "Rutas y tarifas desde Santo Domingo",
  `Consulta la tarifa base de Santo Domingo a Quito (${quitoRoute.price}) y las rutas a Los Valles, Manta y Guayaquil. Revisa horarios y reserva en la app.`
);

export default function RoutesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Rutas y precios"
        image="/assets/mockup-folder.jpg"
        text="Viaja con compañías de transporte aliadas desde o hacia Santo Domingo. Consulta horarios y cupos para tu fecha en la app de pasajeros."
        title="Rutas y tarifas base desde Santo Domingo"
      />
      <section aria-labelledby="tarifas" className="bg-brand-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black" id="tarifas">Trayectos en ambos sentidos</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {routes.map((route) => (
              <RouteCard key={`${route.from}-${route.to}`} {...route} />
            ))}
          </div>
          <p className="mt-7 rounded-lg border border-white/20 bg-white/10 p-5 text-sm leading-6 text-white/70">
            {ROUTE_PRICING_NOTE}
          </p>
          <ButtonLink className="mt-7" href="/#descargas-pasajeros">Descargar app de pasajeros</ButtonLink>
        </div>
      </section>
      <ContactPanel />
    </main>
  );
}
