import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { privacyPolicy } from "@/lib/legal-content";

export const metadata = pageMetadata(
  "/politica-de-privacidad",
  "Política de privacidad",
  "Política de privacidad de ALEN GO para usuarios, verificación de identidad, reservas, ubicación y protección de datos."
);

export default function PrivacyPolicyPage() {
  return <LegalPage {...privacyPolicy} />;
}
