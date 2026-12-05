import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { dataHandlingPolicy } from "@/lib/legal-content";

export const metadata = pageMetadata(
  "/politica-de-tratamiento-de-datos",
  "Política de tratamiento de datos",
  "Política de tratamiento de datos de ALEN GO para reservas, pasajeros, encomiendas, pagos y solicitudes."
);

export default function DataHandlingPolicyPage() {
  return <LegalPage {...dataHandlingPolicy} />;
}
