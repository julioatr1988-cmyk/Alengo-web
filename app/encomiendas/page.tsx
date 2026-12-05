import { pageMetadata } from "@/lib/seo";
import { PackageCheck, Route, ShieldCheck } from "lucide-react";
import { ContactPanel } from "@/components/ContactPanel";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = pageMetadata(
  "/encomiendas",
  "Encomiendas entre ciudades en Ecuador",
  "Gestiona encomiendas interprovinciales desde ALEN GO. Consulta rutas y coordina el envío con compañías de transporte aliadas."
);

export default function EncomiendasPage() {
  return (
    <main>
      <PageHero
        cta={{ href: "/contacto", label: "Consultar encomienda" }}
        eyebrow="Encomiendas"
        image="/assets/mockup-bag.jpg"
        text="Coordina el envío con compañías de transporte aliadas desde la app ALEN GO. Consulta la ruta y las opciones disponibles antes de enviar."
        title="Encomiendas entre ciudades en Ecuador"
      />
      <section className="bg-brand-mist py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            text="Ten a mano el origen, el destino y los datos de contacto de quien envía y quien recibe."
            title="Qué necesitas para coordinar un envío"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: PackageCheck,
                title: "Datos del envío",
                text: "Registra información de contacto, origen, destino y detalles de la encomienda en la app."
              },
              {
                icon: Route,
                title: "Ruta definida",
                text: "Consulta las rutas y horarios según la disponibilidad de las compañías aliadas."
              },
              {
                icon: ShieldCheck,
                title: "Soporte operativo",
                text: "Usa los canales oficiales de contacto si tienes dudas sobre el envío."
              }
            ].map(({ icon: Icon, title, text }) => (
              <article className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200" key={title}>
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
