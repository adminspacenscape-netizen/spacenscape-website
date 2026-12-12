import Link from "next/link";
import { Animate } from "@/components/motion/Animate";
import { Img } from "@/components/media/Img";
import { Arrow } from "@/components/ui/Button";
import { PageHero, PricingCards, ProcessSteps, SectionHead } from "@/components/sections/Shared";
import { principles } from "@/content/company";
import { services } from "@/content/services";
import { pick } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Architecture, Construction & Interior Design Services in Bangalore",
  description:
    "One team for your whole home in Bengaluru: architectural design and 3D elevations, turnkey house construction, and interior design with modular kitchens and wardrobes.",
  path: "/services",
  og: "projects",
  keywords: ["architecture services bangalore", "construction services bangalore", "interior design services bangalore", "design and build bangalore", "turnkey home solutions bangalore"],
});

export default function ServicesPage() {
  return (
    <Animate>
      <PageHero
        eyebrow="Our services"
        title="Concept to keys, under one roof"
        lede="Architecture, construction and interiors delivered by one accountable team, so nothing falls between the gaps."
        image={pick("elevations", 66)}
        alt="Contemporary residence designed and built by Space N Scape"
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <section aria-label="Services" className="wrap py-24 lg:py-36">
        <ul className="space-y-24 lg:space-y-36">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group grid items-center gap-10 lg:grid-cols-12">
                <div className={`relative aspect-[4/3] overflow-hidden rounded-lg lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`} data-clip>
                  <div data-parallax="6" className="absolute inset-0">
                    <Img item={pick(...s.hero)} alt={`${s.name} by Space N Scape`} sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                  </div>
                </div>
                <div className={`lg:col-span-4 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`} data-reveal>
                  {/* Decorative oversized numeral: desktop places it above the heading;
                      phones and tablets pair it to the right of the heading (matching home). */}
                  <span
                    aria-hidden
                    data-n={s.index}
                    className="display hidden leading-[0.76] tracking-[-0.04em] text-ink/15 transition-colors duration-700 select-none group-hover:text-accent/55 before:content-[attr(data-n)] lg:mb-5 lg:block lg:text-[9.5rem] xl:text-[11.5rem] 2xl:text-[13rem]"
                  />
                  <div className="flex items-end justify-between gap-4">
                    <h2 className="display display-md">{s.name}</h2>
                    <span
                      aria-hidden
                      data-n={s.index}
                      className="display -mb-[0.08em] shrink-0 text-[5.5rem] leading-[0.76] tracking-[-0.04em] text-ink/15 transition-colors duration-700 select-none group-hover:text-accent/55 before:content-[attr(data-n)] sm:text-[7rem] lg:hidden"
                    />
                  </div>
                  <p className="mt-5 leading-relaxed text-muted">{s.summary}</p>
                  <ul className="mt-8 space-y-2 border-t border-ink/12 pt-6 text-sm">
                    {s.offerings.map((o) => (
                      <li key={o.title}>{o.title}</li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">
                    Explore {s.name.toLowerCase()} <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="principles-title" className="bg-paper-2 py-24 lg:py-36">
        <div className="wrap">
          <SectionHead
            id="principles-title"
            eyebrow="Designed for life in the city"
            title="What we plan for in every project"
            aside={<p className="leading-relaxed">The details that decide whether a home is comfortable for decades, not just photogenic on handover day.</p>}
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p} className="flex items-baseline gap-5 bg-paper-2 p-8" data-reveal style={{ ["--d" as string]: `${(i % 3) * 0.06}s` }}>
                <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-2xl lg:text-3xl">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-20">
            <PricingCards />
          </div>
        </div>
      </section>

      <ProcessSteps />
    </Animate>
  );
}
