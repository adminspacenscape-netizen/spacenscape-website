import { Animate } from "@/components/motion/Animate";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/sections/Shared";
import { PostCard } from "@/components/blog/PostCard";
import { sortedPosts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Blog: Home Building, Interiors & Design Guides for Bangalore",
  description:
    "Practical guides from Space N Scape's architects and engineers: construction costs in Bangalore, interior budgets, modular kitchens, elevations, Vaastu and what to check on site.",
  path: "/blog",
  og: "blog",
  keywords: ["house construction blog bangalore", "interior design tips", "home building guide india", "architects in bangalore blog"],
});

export default function BlogPage() {
  const [featured, ...rest] = sortedPosts();
  return (
    <Animate>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${site.name} Blog`,
          url: `${site.url}/blog`,
          publisher: { "@id": `${site.url}/#business` },
          blogPost: sortedPosts().map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}`, datePublished: p.published })),
        }}
      />
      <section className="wrap pt-36 pb-16 lg:pt-48 lg:pb-20">
        <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h1 className="display display-lg lg:col-span-8">
            <span className="rise-line">
              <span>Notes from the studio</span>
            </span>
          </h1>
          <p className="lede fade-late text-muted lg:col-span-4">
            Straightforward guides on building and furnishing a home in Bengaluru, from the people who design, build and fit them out.
          </p>
        </div>
      </section>

      {/* screen-reader headings keep the outline h1 → h2 → h3 (the cards' titles are h3) */}
      <section aria-labelledby="latest-title" className="wrap border-t border-ink/12 pt-14 lg:pt-20">
        <h2 id="latest-title" className="sr-only">
          Latest article
        </h2>
        <div data-reveal>
          <PostCard post={featured} large priority />
        </div>
      </section>

      <section aria-labelledby="all-title" className="wrap py-20 lg:py-28">
        <h2 id="all-title" className="sr-only">
          All articles
        </h2>
        <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug} data-reveal>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </section>
    </Animate>
  );
}
