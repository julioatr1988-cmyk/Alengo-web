import { pageMetadata } from "@/lib/seo";
import { ContactPanel } from "@/components/ContactPanel";
import { ServiceCard } from "@/components/Cards";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { quitoRoute, services } from "@/lib/site";
import { ButtonLink } from "@/components/ButtonLink";

export const metadata = pageMetadata(
  "/servicios",
  "Servicios de transporte puerta a puerta en Ecuador",
  "Reserva tu asiento, coordina encomiendas o programa un traslado al aeropuerto con compañías aliadas a través de la app ALEN GO."
);

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Servicios"
        image="/assets/mockup-shirt.jpg"
        text="Reserva tu asiento, coordina un envío o programa un traslado con compañías de transporte aliadas de ALEN GO."
        title="Viajes puerta a puerta, encomiendas y traslados"
      />
      <section className="bg-brand-mist py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            text="ALEN GO concentra los servicios clave para viajes interprovinciales y operaciones de movilidad."
            title="Todo en una sola app"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={quitoRoute.href} variant="dark">Viajes Santo Domingo – Quito</ButtonLink>
            <ButtonLink href="/rutas-y-precios">Ver rutas y tarifas</ButtonLink>
          </div>
        </div>
      </section>
      <ContactPanel />
    </main>
  );
}
