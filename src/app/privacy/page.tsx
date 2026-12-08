import LegalDocument from "@/components/LegalDocument";
import { PRIVACY } from "@/lib/legal/privacy";

export const metadata = {
  title: "Privacy Policy | PRISM HK 私隱政策",
  description: "How PRISM handles personal data, including our Personal Information Collection Statement. PRISM HK 私隱政策。",
};

export default function PrivacyPage() {
  return <LegalDocument title="Privacy Policy" sections={PRIVACY} />;
}
