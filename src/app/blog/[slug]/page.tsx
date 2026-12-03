import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Animate } from "@/components/motion/Animate";
import { JsonLd } from "@/components/ui/JsonLd";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/media/Img";
import { Breadcrumbs, FaqList } from "@/components/sections/Shared";
import { Prose } from "@/components/blog/Prose";
import { PostCard } from "@/components/blog/PostCard";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/sections/TableOfContents";
import { formatDate, headingId, postBySlug, posts, readingMinutes, relatedPosts } from "@/content/blog";
import { media } from "@/lib/media";
import { articleJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  const base = pageMetadata({
    title: post.metaTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    og: `blog-${post.slug}`,
    keywords: post.keywords,
  });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.published, modifiedTime: post.updated, section: post.category },
  };
}

// Every slug is prerendered by generateStaticParams (anything else 404s), so navigations here are
// already instant; this only exempts the page from the dev-time instant-navigation validator.
export const instant = false;

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  const cover = media(post.cover);
  const toc = post.body.filter((b) => b.type === "h2").map((b) => ({ id: headingId(b.text), label: b.text }));
  const related = relatedPosts(post);
  const path = `/blog/${post.slug}`;

  return (
    <Animate>
      <ReadingProgress />
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          path,
          image: `/og/blog-${post.slug}.jpg`,
          published: post.published,
          updated: post.updated,
          keywords: post.keywords,
          section: post.category,
        })}
      />
      {post.faqs && <JsonLd data={faqJsonLd(post.faqs.map((f, i) => ({ id: String(i), ...f })))} />}

      <article>
        <header className="wrap pt-36 lg:pt-48">
          <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: post.category, path }]} />
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] text-muted uppercase">
            <span className="text-accent-deep">{post.category}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            {post.updated !== post.published && (
              <>
                <span aria-hidden>·</span>
                <span>
                  Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              </>
            )}
            <span aria-hidden>·</span>
            <span>{readingMinutes(post)} min read</span>
          </p>
          <h1 className="display display-md mt-6 max-w-5xl lg:text-[4.2rem] lg:leading-[1.02]">{post.title}</h1>
          <p className="lede mt-8 max-w-3xl text-muted">{post.excerpt}</p>
        </header>

        <div className="wrap mt-14 lg:mt-20">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl" data-reveal>
            <div data-parallax="6" className="absolute inset-0">
              <Img item={cover} alt={post.coverAlt} sizes="100vw" priority className="object-cover" />
            </div>
          </div>
        </div>

        <div className="wrap grid gap-14 py-16 lg:grid-cols-12 lg:py-24">
          {/* table of contents */}
          <aside className="hidden lg:col-span-3 lg:block">
            <TableOfContents items={toc} label="In this article" />
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <Prose blocks={post.body} />

            <div className="mt-16 flex max-w-[68ch] flex-col gap-6 rounded-2xl bg-ink p-8 text-paper sm:p-10">
              <p className="display text-[2rem] leading-tight">Planning your home in Bengaluru?</p>
              <p className="text-paper/70">Talk to our architects and engineers. The first consultation and estimate are free.</p>
              <div className="flex flex-wrap gap-3">
                <Button href={post.cta.href} variant="light">{post.cta.label}</Button>
                <Button href={whatsappLink(`Hi Space N Scape, I read "${post.title}" and would like to talk about my project.`)} variant="outline-light">
                  WhatsApp us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {post.faqs && (
        <section aria-labelledby="post-faq-title" className="wrap border-t border-ink/12 py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <h2 id="post-faq-title" className="display display-md lg:col-span-4" data-split>
              Quick answers
            </h2>
            <div className="lg:col-span-8">
              <FaqList items={post.faqs.map((f, i) => ({ id: String(i), ...f }))} />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="related-title" className="bg-paper-2 py-20 lg:py-28">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <h2 id="related-title" className="display display-md" data-split>
              Keep reading
            </h2>
            <Link href="/blog" className="link-u hidden text-sm font-semibold sm:inline">
              All articles
            </Link>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug} data-reveal>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Animate>
  );
}
