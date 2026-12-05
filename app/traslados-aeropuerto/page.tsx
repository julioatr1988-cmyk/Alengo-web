import { pageMetadata } from "@/lib/seo";
import { Clock3, Plane, ShieldCheck } from "lucide-react";
import { ContactPanel } from "@/components/ContactPanel";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = pageMetadata(
  "/traslados-aeropuerto",
  "Traslados desde y hacia el aeropuerto en Ecuador",
  "Consulta cómo programar tu traslado al aeropuerto con ALEN GO y coordina la hora, el punto de salida y el destino con operadores aliados."
);

export default function AirportTransfersPage() {
  return (
    <main>
      <PageHero
        cta={{ href: "/contacto", label: "Coordinar traslado" }}
        eyebrow="Traslados programados"
        image="/assets/mockup-watch.jpg"
        text="Programa traslados hacia o desde el aeropuerto con operadores aliados y seguimiento operativo."
        title="Traslados desde y hacia el aeropuerto"
      />
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            text="Consulta disponibilidad y coordina la hora, el punto de recogida y el destino antes de confirmar el traslado."
            title="Qué coordinar antes de reservar"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Plane,
                title: "Traslado planificado",
                text: "Coordina hora, punto de salida y destino con anticipación."
              },
              {
                icon: Clock3,
                title: "Horario y disponibilidad",
                text: "Consulta las opciones para la fecha de tu viaje."
              },
              {
                icon: ShieldCheck,
                title: "Compañías aliadas",
                text: "El servicio se coordina con operadores aliados. Usa los canales oficiales si necesitas ayuda."
              }
            ].map(({ icon: Icon, title, text }) => (
              <article className="rounded-lg bg-brand-mist p-6 ring-1 ring-slate-200" key={title}>
                <Icon className="h-8 w-8 text-brand-orange" />
                <h3 className="mt-6 text-xl font-black text-brand-navy">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactPanel />
    </main>
  );
}
