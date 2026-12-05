import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { dataProtectionPolicy } from "@/lib/legal-content";

export const metadata = pageMetadata(
  "/proteccion-de-datos",
  "Protección de datos",
  "Protección de datos personales de ALEN GO conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador."
);

export default function DataProtectionPage() {
  return <LegalPage {...dataProtectionPolicy} />;
}
