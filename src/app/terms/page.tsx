import { LegalPage } from "@/components/sections/LegalPage";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms that apply to using the Space N Scape website, including how to read our prices, estimates and 3D renderings.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage title="Terms of use" path="/terms" blocks={terms} />;
}
