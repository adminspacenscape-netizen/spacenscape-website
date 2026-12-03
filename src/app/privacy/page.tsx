import { LegalPage } from "@/components/sections/LegalPage";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Space N Scape collects, uses and protects personal data shared through our website, in line with India's Digital Personal Data Protection Act, 2023.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" path="/privacy" blocks={privacy} />;
}
