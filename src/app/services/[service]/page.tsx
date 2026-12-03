import { ReelsRail } from "@/components/sections/ReelsRail";
import Link from "next/link";
import { ScrubText } from "@/components/motion/ScrubText";
import { notFound } from "next/navigation";
import { Animate } from "@/components/motion/Animate";
import { Img } from "@/components/media/Img";
import { Arrow, Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqList, PageHero, ProcessSteps, SectionHead } from "@/components/sections/Shared";
import { categoryBySlug } from "@/content/categories";
import { faqById } from "@/content/faqs";
import { serviceBySlug, services } from "@/content/services";
import { mediaInCategory, pick } from "@/lib/media";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[service]">) {
  const s = serviceBySlug((await params).service);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, absoluteTitle: true, description: s.metaDescription, path: `/services/${s.slug}`, og: s.slug, keywords: s.keywords });
}

// Every slug is prerendered by generateStaticParams (anything else 404s), so navigations here are
// already instant; this only exempts the page from the dev-time instant-navigation validator.
export const instant = false;

export default async function ServicePage({ params }: PageProps<"/services/[service]">) {
  const s = serviceBySlug((await params).service);
  if (!s) notFound();
  const faqItems = s.faqs.map(faqById);
  const others = services.filter((o) => o.slug !== s.slug);
  const path = `/services/${s.slug}`;

  return (
    <Animate>
      <JsonLd data={[serviceJsonLd({ name: `${s.name} services in Bengaluru`, serviceType: s.name, description: s.metaDescription, path }), faqJsonLd(faqItems)]} />

      <PageHero
        eyebrow={s.eyebrow}
        title={s.h1}
        lede={s.lede}
        image={pick(...s.hero)}
        alt={`${s.name} by Space N Scape, Bengaluru`}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: s.name, path },
        ]}
      />

      {/* facts */}
      <section aria-label={`${s.name} at a glance`} className="border-b border-ink/10">
        <dl className="wrap grid divide-y divide-ink/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {s.facts.map((f, i) => (
            <div key={f.label} className="py-10 sm:px-8 sm:first:pl-0" data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="display text-6xl lg:text-7xl">{f.value}</dd>
              <dd className="mt-3 max-w-[16rem] text-sm text-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* overview */}
      <section aria-labelledby="overview-title" className="wrap grid gap-14 py-24 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-5">
          <p className="eyebrow text-muted" data-reveal>
            Overview
          </p>
          <h2 id="overview-title" className="display display-md mt-5" data-split>
            {s.name} with Space N Scape
          </h2>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ScrubText className="display display-sm">{s.summary}</ScrubText>
          <div className="prose-body lede mt-10 text-ink/80" data-reveal>
            {s.body.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact">Get a free estimate</Button>
            <Button href="/faqs" variant="outline">
              Pricing &amp; FAQs
            </Button>
          </div>
        </div>
      </section>

      {/* image strip: one row height, each photo at (close to) its own shape, so nothing is blown up or cut hard */}
      <section aria-label={`${s.name} gallery preview`} className="overflow-hidden pb-24 lg:pb-36">
        <ReelsRail tone="light" label="photos" className="">
          {s.strip.map(([cat, n], i) => {
            const item = pick(cat, n);
            const ratio = Math.min(1.5, Math.max(0.8, item.width / item.height));
            return (
              <li
                key={`${cat}-${n}`}
                className="relative h-[clamp(15rem,48svh,26rem)] shrink-0 snap-start overflow-hidden rounded-lg bg-paper-2"
                style={{ aspectRatio: ratio, ["--d" as string]: `${i * 0.06}s` }}
                data-reveal
              >
                <Img item={item} alt={`${categoryBySlug(cat)?.alt ?? s.name} ${n}`} sizes="(min-width: 1024px) 40vw, 80vw" className="pointer-events-none object-cover" />
              </li>
            );
          })}
        </ReelsRail>
      </section>

      {/* offerings */}
      <section aria-labelledby="offer-title" className="bg-ink py-24 text-paper lg:py-36">
        <div className="wrap">
          <p className="eyebrow text-paper/60" data-reveal>
            What&apos;s included
          </p>
          <h2 id="offer-title" className="display display-md mt-5 max-w-4xl" data-split>
            Everything you need, <em>handled by one team.</em>
          </h2>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-xl bg-paper/12 sm:grid-cols-2 lg:grid-cols-3">
            {s.offerings.map((o, i) => (
              <li key={o.title} className="bg-ink p-8 lg:p-10" data-reveal style={{ ["--d" as string]: `${(i % 3) * 0.08}s` }}>
                <span className="text-xs text-paper/55">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-8 text-3xl">{o.title}</h3>
                <p className="mt-4 leading-relaxed text-paper/65">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* related categories */}
      <section aria-labelledby="related-title" className="wrap py-24 lg:py-36">
        <SectionHead id="related-title" eyebrow="Related work" title="See it in our portfolio" />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.categories.map((slug, i) => {
            const c = categoryBySlug(slug)!;
            return (
              <li key={slug} data-reveal style={{ ["--d" as string]: `${i * 0.06}s` }}>
                <Link href={`/projects/${slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                    <Img item={pick(slug, c.cover)} alt={`${c.alt} ${c.cover}`} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105" />
                  </div>
                  <p className="mt-4 flex items-baseline justify-between">
                    <span className="display text-3xl">{c.label}</span>
                    <span className="text-sm text-muted">{mediaInCategory(slug).length} images</span>
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <ProcessSteps dark />

      {/* FAQs */}
      <section aria-labelledby="faq-title" className="wrap grid gap-12 py-24 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-4">
          <p className="eyebrow text-muted" data-reveal>
            FAQs
          </p>
          <h2 id="faq-title" className="display display-md mt-5" data-split>
            Questions, answered.
          </h2>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={faqItems} />
        </div>
      </section>

      {/* other services */}
      <section aria-label="Other services" className="border-t border-ink/10">
        <div className="wrap grid sm:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="group flex items-center justify-between gap-6 border-ink/10 py-12 sm:odd:border-r sm:odd:pr-10 sm:even:pl-10">
              <span>
                <span className="text-xs tracking-widest text-muted uppercase">Next · {o.index}</span>
                <span className="display mt-2 block text-5xl transition-transform duration-700 ease-out-expo group-hover:translate-x-2">{o.name}</span>
              </span>
              <Arrow className="size-6 shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </Animate>
  );
}
