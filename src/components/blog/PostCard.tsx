import Link from "next/link";
import { Img } from "@/components/media/Img";
import { formatDate, readingMinutes, type Post } from "@/content/blog";
import { media } from "@/lib/media";

export function PostCard({
  post,
  large = false,
  tone = "dark",
  priority = false,
}: {
  post: Post;
  large?: boolean;
  tone?: "dark" | "light";
  /** the page's largest image (the featured post on /blog): load it first */
  priority?: boolean;
}) {
  const muted = tone === "light" ? "text-paper/60" : "text-muted";
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden rounded-xl ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Img
          item={media(post.cover)}
          alt={post.coverAlt}
          sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]"
          priority={priority}
        />
      </div>
      <p className={`mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] uppercase ${muted}`}>
        <span className={tone === "light" ? "text-accent-soft" : "text-accent-deep"}>{post.category}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.published}>{formatDate(post.published)}</time>
        <span aria-hidden>·</span>
        <span>{readingMinutes(post)} min read</span>
      </p>
      <h3 className={`display mt-3 leading-[1.08] ${large ? "text-[2.2rem] lg:text-[3rem]" : "text-[1.75rem] lg:text-[2rem]"}`}>
        {/* hover: the title turns brand red (no underline) and the image zooms */}
        <Link
          href={`/blog/${post.slug}`}
          className={`transition-colors duration-500 after:absolute after:inset-0 ${tone === "light" ? "group-hover:text-accent-soft" : "group-hover:text-accent-deep"}`}
        >
          {post.title}
        </Link>
      </h3>
      <p className={`mt-3 max-w-xl leading-relaxed ${muted}`}>{post.excerpt}</p>
    </article>
  );
}
