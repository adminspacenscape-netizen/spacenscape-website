import { Animate } from "@/components/motion/Animate";
import { ScrubText } from "@/components/motion/ScrubText";
import { Img } from "@/components/media/Img";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero, ProcessSteps, SectionHead, Testimonials } from "@/components/sections/Shared";
import { founder, pillars, principles } from "@/content/company";
import { media, pick } from "@/lib/media";
import { businessId, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Space N Scape: Architects & Builders in Bengaluru Since 2014",
  description:
    "Founded in 2014 by Prashanth Rao, Space N Scape is a Bengaluru design-and-build studio of architects, engineers and interior designers delivering homes across South India.",
  path: "/about",
  og: "about",
  keywords: ["space n scape", "space n scape architects", "prashanth rao architect", "architecture firm bangalore", "design and build studio bengaluru"],
});

export default function AboutPage() {
  return (
    <Animate>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${site.url}/about`,
          mainEntity: { "@id": businessId },
        }}
      />
      <PageHero
        eyebrow="The studio"
        title="Made with trust, since 2014"
        lede="A Bengaluru studio of architects, site engineers, project managers and interior designers who design, build and furnish homes as one team."
        image={pick("elevations", 17)}
        alt="Residence designed by Space N Scape at dusk"
        crumbs={[{ name: "Studio", path: "/about" }]}
      />

      <section aria-labelledby="story-title" className="wrap grid gap-14 py-24 lg:grid-cols-12 lg:py-40">
        <div className="lg:col-span-4">
          <p className="eyebrow text-muted" data-reveal>
            Who we are
          </p>
          <h2 id="story-title" className="display display-md mt-5" data-split>
            Design and execution, finally in the same room.
          </h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <ScrubText className="display display-sm">
            Space N Scape began in 2014 with a simple idea: homeowners should not have to coordinate an architect, a builder
            and an interior designer who never talk to each other.
          </ScrubText>
          <div className="prose-body mt-10 leading-relaxed text-muted" data-reveal>
            <p>
              Today our team designs and builds independent houses, villas and apartments, and fits out offices, retail
              stores, restaurants and cafés, for clients across Bengaluru and South India. Every project gets a dedicated team
              of designers, site engineers and project managers who see it through from concept to handover.
            </p>
            <p>
              We believe in comfort, luxury, fluid design and good looks that hold up to the challenges of city life. That
              means sweating the details that rarely make it into photographs: airflow, heat, waterproofing, wiring and
              plumbing done to code, and a budget that holds.
            </p>
          </div>
        </div>
      </section>

      {/* founder */}
      <section aria-labelledby="founder-title" className="bg-ink py-24 text-paper lg:py-40">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:col-span-5" data-clip>
            <Img item={media("_brand/founder-prashanth-rao")} alt="Prashanth Rao, founder and CEO of Space N Scape" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-paper/60" data-reveal>
              Founder
            </p>
            <blockquote className="display display-sm mt-8" data-split>
              “{founder.quote}”
            </blockquote>
            <h2 id="founder-title" className="mt-10 text-lg font-semibold" data-reveal>
              {founder.name}
              <span className="block text-sm font-normal text-paper/55">{founder.role}</span>
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-paper/65" data-reveal>
              {founder.bio}
            </p>
          </div>
        </div>
      </section>

      {/* pillars */}
      <section aria-labelledby="pillars-title" className="wrap py-24 lg:py-40">
        <SectionHead id="pillars-title" eyebrow="What we stand for" title="Three promises we keep on every project." />
        <ul className="mt-16 grid gap-10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li key={p.title} className="border-t border-ink/15 pt-8" data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-6 text-4xl">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* why us */}
      <section aria-labelledby="why-title" className="bg-paper-2 py-24 lg:py-40">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-muted" data-reveal>
              Why families choose us
            </p>
            <h2 id="why-title" className="display display-md mt-5" data-split>
              The balance between form and function.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted" data-reveal>
              Our architects and interior designers work to get both right in every space, and our project managers watch the
              technical details that keep a home healthy and efficient.
            </p>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-xl bg-ink/10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {principles.map((p) => (
              <li key={p} className="bg-paper-2 p-7 text-lg" data-reveal>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps />
      <Testimonials />
    </Animate>
  );
}
