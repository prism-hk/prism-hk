import LegalDocument from "@/components/LegalDocument";
import { TERMS } from "@/lib/legal/terms";

export const metadata = {
  title: "Terms of Service | PRISM HK 服務條款",
  description: "The terms for using prism.lgbt and PRISM's services. PRISM HK 服務條款。",
};

export default function TermsPage() {
  return <LegalDocument title="Terms of Service" sections={TERMS} />;
}
