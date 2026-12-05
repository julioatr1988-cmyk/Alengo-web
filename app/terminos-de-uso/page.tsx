import { LegalPage } from "@/components/LegalPage";
import { termsOfUse } from "@/lib/legal-content";
import { pageMetadata } from "@/lib/seo";

const description =
  "Consulta los Términos de Uso de ALEN GO, las normas de conducta, seguridad, reportes, bloqueo de usuarios y condiciones para utilizar la plataforma.";

export const metadata = pageMetadata("/terminos-de-uso", "Términos de Uso", description);

export default function TermsOfUsePage() {
  return <LegalPage {...termsOfUse} />;
}
