import Link from "next/link";
import { notFound } from "next/navigation";
import { Animate } from "@/components/motion/Animate";
import { Gallery } from "@/components/gallery/Gallery";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/sections/Shared";
import { categories, categoryBySlug } from "@/content/categories";
import { serviceBySlug } from "@/content/services";
import { mediaInCategory } from "@/lib/media";
import { galleryJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[category]">) {
  const c = categoryBySlug((await params).category);
  if (!c) return {};
  return pageMetadata({ title: c.metaTitle, absoluteTitle: true, description: c.metaDescription, path: `/projects/${c.slug}`, og: c.slug === "construction" ? "construction" : c.slug, keywords: c.keywords });
}

// Every slug is prerendered by generateStaticParams (anything else 404s), so navigations here are
// already instant; this only exempts the page from the dev-time instant-navigation validator.
export const instant = false;

export default async function CategoryPage({ params }: PageProps<"/projects/[category]">) {
  const c = categoryBySlug((await params).category);
  if (!c) notFound();
  const items = mediaInCategory(c.slug).map((m, i) => ({ ...m, alt: `${c.alt}, design ${i + 1}` }));
  const service = serviceBySlug(c.service)!;
  const path = `/projects/${c.slug}`;

  return (
    <Animate>
      <JsonLd data={galleryJsonLd({ name: c.h1, description: c.metaDescription, path, images: items })} />

      <section className="wrap pt-28 pb-10 lg:pt-48 lg:pb-16">
        <Breadcrumbs
          items={[
            { name: "Our work", path: "/projects" },
            { name: c.label, path },
          ]}
        />
        <div className="grid gap-10 lg:min-h-[17rem] lg:grid-cols-12 lg:items-end xl:min-h-[14.5rem]">
          <h1 className="display display-lg lg:col-span-7">
            {c.h1Lines.map((line, i) => (
              <span key={line} className="rise-line">
                <span style={i ? { animationDelay: `${i * 0.12}s` } : undefined}>{line}</span>
              </span>
            ))}
          </h1>
          <div className="fade-late space-y-4 leading-relaxed text-muted lg:col-span-5">
            {c.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* category switcher */}
      <nav aria-label="Portfolio categories" className="sticky top-0 z-30 border-y border-ink/10 bg-paper/90 backdrop-blur-xl">
        <ul className="wrap no-scrollbar flex gap-2 overflow-x-auto py-3">
          {categories.map((o) => (
            <li key={o.slug} className="shrink-0">
              <Link
                href={`/projects/${o.slug}`}
                aria-current={o.slug === c.slug ? "page" : undefined}
                className={`block rounded-full px-4 py-2 text-sm transition-colors ${o.slug === c.slug ? "bg-ink text-paper" : "hover:bg-ink/6"}`}
              >
                {o.label}
                <span className="ml-1.5 text-xs opacity-70">{mediaInCategory(o.slug).length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-label={`${c.label} gallery`} className="wrap py-10 lg:py-14">
        <Gallery items={items} />
      </section>

      <section aria-label="Next step" className="wrap pb-16 lg:pb-36">
        <div className="grid gap-8 rounded-2xl bg-paper-2 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-14">
          <div className="lg:col-span-8">
            <p className="eyebrow text-muted">{service.name}</p>
            <h2 className="display display-sm mt-4">Like what you see? Let&apos;s design yours.</h2>
            <p className="mt-4 max-w-xl text-muted">{service.summary}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="/contact">Free consultation</Button>
            <Button href={`/services/${service.slug}`} variant="outline">
              About {service.name.toLowerCase()}
            </Button>
          </div>
        </div>
      </section>
    </Animate>
  );
}
