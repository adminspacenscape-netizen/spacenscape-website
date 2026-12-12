import Link from "next/link";
import { Animate } from "@/components/motion/Animate";
import { Img } from "@/components/media/Img";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs, ReelsStrip } from "@/components/sections/Shared";
import { categories } from "@/content/categories";
import { mediaInCategory, pick } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { ArrowRightBoldIcon } from "@/components/ui/Icons";
import { CircleRing } from "@/components/ui/CircleRing";

export const metadata = pageMetadata({
  title: "Our Work: House Elevations, Interiors & Construction in Bangalore",
  description:
    "Explore Space N Scape's portfolio: 3D house elevations, living rooms, bedrooms, modular kitchens, dining, kids' rooms and real construction-site photos from Bengaluru.",
  path: "/projects",
  og: "projects",
  keywords: ["house elevation designs", "interior design portfolio bangalore", "home interior photos", "modern house designs bangalore", "construction projects bangalore"],
});

// Grid cell and image frame for each category, in order. The pair in row two share a fixed
// height (not an aspect ratio) so their captions line up although their widths differ.
const PAIR = "aspect-[4/3] lg:aspect-auto lg:h-[clamp(22rem,34vw,38rem)]";
const LAYOUT = [
  { li: "md:col-span-2 lg:col-span-12", box: "aspect-[4/3] lg:aspect-[21/9]", sizes: "100vw" },
  { li: "lg:col-span-7", box: PAIR, sizes: "(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw" },
  { li: "lg:col-span-5", box: PAIR, sizes: "(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw" },
  { li: "lg:col-span-4", box: "aspect-[4/3]", sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" },
  { li: "lg:col-span-4", box: "aspect-[4/3]", sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" },
  { li: "md:col-span-2 lg:col-span-4", box: "aspect-[4/3] md:aspect-[21/9] lg:aspect-[4/3]", sizes: "(min-width: 1024px) 33vw, 100vw" },
  { li: "md:col-span-2 lg:col-span-12", box: "aspect-[4/3] lg:aspect-[21/9]", sizes: "100vw" },
];

export default function ProjectsPage() {
  const total = categories.reduce((n, c) => n + mediaInCategory(c.slug).length, 0);
  return (
    <Animate>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Space N Scape portfolio",
          url: `${site.url}/projects`,
          hasPart: categories.map((c) => ({ "@type": "ImageGallery", name: c.h1, url: `${site.url}/projects/${c.slug}` })),
        }}
      />
      <section className="wrap pt-28 pb-12 lg:pt-48 lg:pb-24">
        <Breadcrumbs items={[{ name: "Our work", path: "/projects" }]} />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h1 className="display display-xl lg:col-span-8">
            <span className="rise-line">
              <span>Our work</span>
            </span>
          </h1>
          <p className="lede fade-late text-muted lg:col-span-4">
            {total} designs and site photographs, grouped by what you are planning. Pick a room, or see how our houses are built.
          </p>
        </div>
      </section>

      <section aria-label="Portfolio categories" className="wrap pb-16 lg:pb-36">
        {/* rows with no gaps: one wide, a pair at equal height, an even three, one wide */}
        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
          {categories.map((c, i) => {
            const l = LAYOUT[i] ?? LAYOUT[3];
            return (
              <li key={c.slug} className={l.li}>
                <Link href={`/projects/${c.slug}`} className="group block" data-reveal>
                  <div className={`relative overflow-hidden rounded-lg ${l.box}`}>
                    <div data-parallax="5" className="absolute inset-0">
                      <Img
                        item={pick(c.slug, c.cover)}
                        alt={`${c.alt} ${c.cover}`}
                        sizes={l.sizes}
                        className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-[1.04]"
                        priority={i === 0}
                      />
                    </div>
                    <span className="absolute top-5 left-5 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                      {mediaInCategory(c.slug).length} images
                    </span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <h2 className="display text-4xl lg:text-5xl">{c.label}</h2>
                      <p className="mt-2 max-w-md text-sm text-muted">{c.short}</p>
                    </div>
                    <span className="relative mt-2 grid size-11 shrink-0 place-items-center rounded-full text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                      <CircleRing className="text-accent/55 group-hover:text-accent" />
                      <ArrowRightBoldIcon aria-hidden className="relative size-4" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <ReelsStrip title="Projects in motion." />
    </Animate>
  );
}
