import { Animate } from "@/components/motion/Animate";
import { FillLink } from "@/components/ui/FillLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/sections/Shared";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { MapEmbed } from "@/components/forms/MapEmbed";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { businessId, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us: Free Consultation with Architects in Bengaluru",
  description:
    "Book a free consultation with Space N Scape in Uttarahalli, Bengaluru. Call +91 98453 20099, WhatsApp us, or send your project details for an estimate.",
  path: "/contact",
  og: "contact",
  keywords: ["architects near uttarahalli", "space n scape contact", "free architect consultation bangalore", "house construction quote bangalore", "interior design consultation bangalore"],
});

export default function ContactPage() {
  return (
    <Animate>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: `${site.url}/contact`, mainEntity: { "@id": businessId } }} />
      <section className="wrap pt-28 pb-10 lg:pt-48 lg:pb-20">
        <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
        <h1 className="display display-xl max-w-6xl">
          <span className="rise-line">
            <span>Let&apos;s talk about</span>
          </span>
          <span className="rise-line">
            <span style={{ animationDelay: "0.1s" }}>
              <em>your home.</em>
            </span>
          </span>
        </h1>
        <p className="lede fade-late mt-8 max-w-2xl text-muted">
          Tell us about your plot, flat or project. The first consultation and estimate are free, with no obligation.
        </p>
      </section>

      <section aria-label="Enquiry form and contact details" className="wrap grid gap-12 pb-16 lg:grid-cols-12 lg:gap-14 lg:pb-36">
        <div className="lg:col-span-7" data-reveal>
          <EnquiryForm />
        </div>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9" data-reveal>
          <div className="grid gap-3">
            <FillLink href={whatsappLink()} target="_blank" rel="noopener" fill="bg-[#0f5f2e] text-white" inner="flex items-center justify-between p-6" className="rounded-2xl bg-[#15803d] text-white">
              <span>
                <span className="block text-sm">Fastest reply</span>
                <span className="mt-1 block text-xl font-semibold">WhatsApp us</span>
              </span>
              <WhatsAppIcon className="size-8" />
            </FillLink>
            {site.phones.map((p) => (
              <FillLink key={p.tel} href={`tel:${p.tel}`} fill="bg-ink text-paper" inner="flex items-center justify-between p-6" className="rounded-2xl border border-ink/15 transition-[border-color] duration-500 hover:border-ink">
                <span>
                  <span className="block text-sm opacity-60">Call</span>
                  <span className="mt-1 block text-xl font-semibold">{p.display}</span>
                </span>
                <PhoneIcon className="size-6" />
              </FillLink>
            ))}
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">Email</h2>
            <a href={`mailto:${site.email}`} className="link-u mt-3 inline-block text-xl">
              {site.email}
            </a>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">Studio</h2>
            <address className="mt-3 leading-relaxed not-italic">
              {site.address.street},<br />
              {site.address.locality},<br />
              {site.address.region} {site.address.postalCode}
            </address>
          </div>
        </aside>
      </section>

      <section aria-label="Map" className="wrap pb-24 lg:pb-36">
        <MapEmbed />
      </section>
    </Animate>
  );
}
