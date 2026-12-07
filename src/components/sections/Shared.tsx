import Image from "next/image";
import { ReelsRail } from "./ReelsRail";
import { FillLink } from "@/components/ui/FillLink";
import type { ReactNode } from "react";
import { Img } from "@/components/media/Img";
import { Reel } from "@/components/media/Reel";
import { JsonLd } from "@/components/ui/JsonLd";
import { googleReviewsConfig, type GoogleReview } from "@/config";
import { process, reels } from "@/content/company";
import type { Faq } from "@/content/faqs";
import type { MediaItem } from "@/lib/media";
import { breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { ArrowUpRightIcon, GoogleGIcon, InstagramIcon, PlusBoldIcon, StarIcon } from "@/components/ui/Icons";
import { CircleRing } from "@/components/ui/CircleRing";

/* ------------------------------------------------------------------ */

/**
 * Breadcrumb trail. The visible trail was removed from the design; only the BreadcrumbList
 * structured data remains, so search results can still show the page's place in the site.
 * (`tone` is kept so callers need not change.)
 */
export function Breadcrumbs({ items }: { items: { name: string; path: string }[]; tone?: "dark" | "light" }) {
  return <JsonLd data={breadcrumbJsonLd(items)} />;
}

/* ------------------------------------------------------------------ */

/** Full-bleed image hero for inner pages. The image is the LCP element, so it is preloaded. */
export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  alt,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  image: MediaItem;
  alt: string;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
}) {
  return (
    <section data-hero className="relative flex min-h-[calc(100svh-3rem)] items-end overflow-hidden bg-ink text-paper lg:min-h-[88svh]">
      <div data-hero-media className="absolute inset-0">
        <div className="settle absolute inset-0">
          <Img item={image} alt={alt} sizes="100vw" priority className="object-cover" />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-ink/60 lg:from-ink lg:via-ink/40 lg:to-ink/55" />
      {/* the copy sits centred in the hero, on desktop too */}
      <div data-hero-copy className="wrap relative flex flex-col self-stretch pt-24 pb-10 sm:pt-32 lg:pt-28 lg:pb-16">
        <div className="my-auto">
          <Breadcrumbs items={crumbs} tone="light" />
          <p className="eyebrow fade-late text-[0.65rem] tracking-[0.12em] text-paper/80 sm:text-xs sm:tracking-[0.18em]">{eyebrow}</p>
          <h1 className="display display-lg mt-4 max-w-6xl sm:mt-5">
            <span className="rise-line">
              <span>{title}</span>
            </span>
          </h1>
          {lede && <p className="lede fade-late mt-5 max-w-2xl text-paper/85 sm:mt-7 sm:text-paper/80">{lede}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function SectionHead({
  eyebrow,
  title,
  aside,
  id,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-8">
        <p className="eyebrow text-muted" data-reveal>
          {eyebrow}
        </p>
        <h2 id={id} className="display display-md mt-5" data-split>
          {title}
        </h2>
      </div>
      {aside && (
        <div className="text-muted lg:col-span-4" data-reveal>
          {aside}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function ProcessSteps({
  dark = false,
  steps = process,
  eyebrow = "How we work",
  title = "Six steps from first meeting to housewarming.",
  lede = "A clear process with sign-offs at every stage, so you always know what happens next and what it costs.",
}: {
  dark?: boolean;
  steps?: { title: string; body: string }[];
  eyebrow?: string;
  title?: ReactNode;
  lede?: string;
}) {
  return (
    <section aria-labelledby="process-title" className={`py-16 lg:py-40 ${dark ? "bg-ink text-paper" : ""}`}>
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className={`eyebrow ${dark ? "text-paper/60" : "text-muted"}`} data-reveal>
              {eyebrow}
            </p>
            <h2 id="process-title" className="display display-md mt-5" data-split>
              {title}
            </h2>
            <p className={`mt-6 max-w-md leading-relaxed ${dark ? "text-paper/65" : "text-muted"}`} data-reveal>
              {lede}
            </p>
          </div>
        </div>
        <ol className="relative lg:col-span-6 lg:col-start-7">
          {steps.map((step, i) => (
            <li key={step.title} className="group/li relative grid grid-cols-[2.3rem_1fr] gap-6 pb-14 last:pb-0" data-reveal>
              {i < steps.length - 1 && (
                <span aria-hidden className={`absolute top-[2.3rem] bottom-0 left-[1.15rem] w-px ${dark ? "bg-paper/15" : "bg-ink/12"}`}>
                  <span data-draw className="absolute inset-0 w-0.5 -translate-x-[0.5px] origin-top bg-accent" />
                </span>
              )}
              {/* bold by default; once the timeline script runs, the ring draws progressively clockwise
                  from 12 o'clock as the line reaches it and the number fades to bold */}
              <span
                data-step
                className={`group/step relative z-10 grid size-[2.3rem] place-items-center rounded-full border text-xs font-medium ${
                  dark ? "border-paper/25 bg-ink text-paper/50" : "border-ink/20 bg-paper text-muted"
                }`}
              >
                {i + 1}
                <svg viewBox="0 0 40 40" aria-hidden className="pointer-events-none absolute -inset-px size-[calc(100%+2px)] -rotate-90 overflow-visible">
                  <circle
                    cx="20"
                    cy="20"
                    r="19"
                    fill="none"
                    pathLength={100}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="100"
                    style={{ strokeDashoffset: "var(--step-offset, 0)" }}
                    className="stroke-accent transition-[stroke-dashoffset] duration-75 ease-out"
                  />
                </svg>
                <span
                  aria-hidden
                  className={`absolute inset-0 grid place-items-center rounded-full font-bold transition-opacity duration-300 group-[:not(.is-on)]/step:in-[.steps-ready]:opacity-0 ${
                    dark ? "text-accent-soft" : "text-accent-deep"
                  }`}
                >
                  {i + 1}
                </span>
              </span>
              <div className="pt-1">
                {/* the active step (furthest the line has reached) is drawn in red */}
                <h3
                  className={`display text-3xl transition-colors duration-500 lg:text-4xl ${
                    dark ? "group-has-[.is-active]/li:text-accent-soft" : "group-has-[.is-active]/li:text-accent-deep"
                  }`}
                >
                  {step.title}
                </h3>
                <p className={`mt-3 max-w-lg leading-relaxed ${dark ? "text-paper/65" : "text-muted"}`}>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function ReelsStrip({ title = "Watch the work come together." }: { title?: string }) {
  return (
    <section aria-labelledby="reels-title" className="overflow-hidden bg-ink py-16 text-paper lg:py-36">
      <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow text-paper/60" data-reveal>
            Reels
          </p>
          <h2 id="reels-title" className="display display-md mt-5 max-w-3xl" data-split>
            {title}
          </h2>
        </div>
        <a href={site.socials.instagram} target="_blank" rel="noopener" className="link-u inline-flex w-fit items-center gap-2 text-sm text-paper/80" data-reveal>
          <InstagramIcon aria-hidden className="size-4 text-accent" />
          More on Instagram @spacenscapedesigns
          <ArrowUpRightIcon aria-hidden className="size-4" />
        </a>
      </div>
      <ReelsRail>
        {reels.map((r, i) => (
          <li key={r.slug} className="w-[min(72vw,calc((100svh-15rem)*0.8))] shrink-0 snap-start sm:w-[min(42vw,calc((100svh-15rem)*0.8))] lg:w-[min(24vw,calc((100svh-15rem)*0.8))] 2xl:w-[min(21vw,calc((100svh-15rem)*0.8))]" data-reveal style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <Reel slug={r.slug} title={r.title} className="aspect-[4/5] rounded-lg" />
            <p className="mt-4 flex items-baseline justify-between gap-4 text-sm">
              <span>{r.title}</span>
              <span className="text-xs tracking-widest text-paper/55 uppercase">{r.tag}</span>
            </p>
          </li>
        ))}
      </ReelsRail>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function ReviewStars({ rating, sizeClass = "size-4" }: { rating: number; sizeClass?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, idx) => {
        const fill = Math.max(0, Math.min(1, rating - idx));
        if (fill >= 1) {
          return <StarIcon key={idx} aria-hidden className={`${sizeClass} text-[#FBBC04]`} />;
        }
        if (fill <= 0) {
          return <StarIcon key={idx} aria-hidden className={`${sizeClass} text-ink/15`} />;
        }
        return (
          <span key={idx} aria-hidden className={`relative inline-block ${sizeClass}`}>
            <StarIcon className={`${sizeClass} text-ink/15`} />
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${Math.round(fill * 100)}%` }}>
              <StarIcon className={`${sizeClass} text-[#FBBC04]`} />
            </span>
          </span>
        );
      })}
    </span>
  );
}

function ReviewerAvatar({ review }: { review: GoogleReview }) {
  const initial = review.name.trim().charAt(0).toUpperCase();
  return (
    <div className="relative size-11 shrink-0">
      {review.avatar ? (
        <Image
          src={review.avatar}
          alt={`${review.name} avatar`}
          width={44}
          height={44}
          className="size-11 rounded-full object-cover ring-1 ring-ink/10"
        />
      ) : (
        <span
          aria-hidden
          className="grid size-11 place-items-center rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: review.avatarBg }}
        >
          {initial}
        </span>
      )}
      {review.isLocalGuide && (
        <span
          aria-hidden
          title="Local Guide"
          className="absolute -right-0.5 -bottom-0.5 grid size-4 place-items-center rounded-full bg-[#E8710A] text-white ring-2 ring-white"
        >
          <StarIcon className="size-2.5" />
        </span>
      )}
    </div>
  );
}

function GoogleReviewCard({ review, hiddenCopy }: { review: GoogleReview; hiddenCopy?: boolean }) {
  return (
    <li
      aria-hidden={hiddenCopy || undefined}
      className="flex w-[84vw] shrink-0 flex-col justify-between rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(17,16,14,0.06),0_8px_24px_rgba(17,16,14,0.04)] ring-1 ring-ink/8 sm:w-[26rem] lg:p-7"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <ReviewerAvatar review={review} />
            <div className="min-w-0">
              <p className="truncate text-[0.95rem] font-semibold leading-tight text-ink">{review.name}</p>
              <p className="mt-0.5 truncate text-xs text-muted">{review.reviewerMeta}</p>
            </div>
          </div>
          <GoogleGIcon aria-hidden className="size-5 shrink-0" />
        </div>

        <div className="mt-4 flex items-center gap-2">
          <ReviewStars rating={review.rating} />
          <span className="text-xs text-muted">{review.date}</span>
        </div>

        <blockquote className="mt-3 text-[0.95rem] leading-relaxed text-ink/90">{review.quote}</blockquote>
      </div>

      <footer className="mt-5 flex items-center justify-between gap-3 border-t border-ink/8 pt-3.5 text-xs">
        <span className="text-muted">Posted on Google</span>
        <span className="truncate text-right font-medium text-accent-deep">{review.project}</span>
      </footer>
    </li>
  );
}

export function Testimonials() {
  const { reviews, rating, sourceLabel, countLabel, placeUrl } = googleReviewsConfig;
  const midpoint = Math.ceil(reviews.length / 2);
  const rows = [reviews.slice(0, midpoint), reviews.slice(midpoint)];
  return (
    <section aria-labelledby="reviews-title" className="overflow-hidden py-16 lg:py-36">
      <SectionHead
        className="wrap"
        id="reviews-title"
        eyebrow="Client words"
        title={
          <>
            Families who trusted us <em>with their homes.</em>
          </>
        }
        aside={
          <div className="space-y-3">
            <a
              href={placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3.5 rounded-2xl bg-white px-4 py-3 shadow-[0_1px_2px_rgba(17,16,14,0.06),0_6px_18px_rgba(17,16,14,0.04)] ring-1 ring-ink/10 transition-shadow hover:shadow-[0_4px_16px_rgba(17,16,14,0.08)]"
            >
              <GoogleGIcon aria-hidden className="size-6 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold leading-none text-ink">{rating.toFixed(1)}</span>
                  <ReviewStars rating={rating} sizeClass="size-3.5" />
                </div>
                <p className="mt-1 text-xs text-muted">
                  {sourceLabel} · {countLabel}
                </p>
              </div>
              <ArrowUpRightIcon aria-hidden className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
            </a>
            <p className="text-sm leading-relaxed">From reviews our clients left on Google. Real homes, real timelines.</p>
          </div>
        }
      />
      <div className="mt-16 space-y-4">
        {rows.map((row, r) => (
          <div key={r} className="marquee flex overflow-hidden py-1" style={{ ["--marquee-duration" as string]: r ? "80s" : "70s" }}>
            <ul className={`marquee-track flex shrink-0 gap-4 pr-4 ${r ? "[animation-direction:reverse]" : ""}`}>
              {[...row, ...row].map((review, i) => (
                <GoogleReviewCard key={`${review.name}-${i}`} review={review} hiddenCopy={i >= row.length} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-ink/15">
      {items.map((f) => (
        <details key={f.id} className="group border-b border-ink/15" data-reveal>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-7">
            <h3 className="display text-2xl leading-snug lg:text-3xl">{f.q}</h3>
            <span className="relative mt-2 grid size-9 shrink-0 place-items-center rounded-full text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white group-open:bg-accent group-open:text-white">
              <CircleRing className="text-accent/55 group-hover:text-accent group-open:text-accent" />
              <PlusBoldIcon aria-hidden className="relative size-4 transition-transform duration-500 group-open:rotate-45" />
            </span>
          </summary>
          <p className="max-w-3xl pb-8 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function PricingCards() {
  const cards = [
    { k: "2BHK interiors", v: "₹3.99 L", sub: "starting price · 6–8 weeks", href: "/services/interior-design" },
    { k: "3BHK interiors", v: "₹4.99 L", sub: "starting price · 8–10 weeks", href: "/services/interior-design" },
    { k: "Design & build", v: "₹1,950", sub: "per sq.ft onwards · + 3% design fee", href: "/services/construction" },
  ];
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {cards.map((c, i) => (
        <li key={c.k} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
          <FillLink
            href={c.href}
            fill="bg-ink text-paper"
            inner="flex h-full flex-col justify-between p-6 lg:p-10"
            className="h-full rounded-xl border border-ink/12 bg-paper transition-[border-color] duration-500 hover:border-ink"
          >
            <span className="block text-xs font-semibold tracking-[0.2em] text-muted uppercase in-[.fill-layer]:text-accent">{c.k}</span>
            <span className="display mt-8 block text-5xl sm:mt-14 sm:text-6xl lg:text-7xl">{c.v}</span>
            <span className="mt-4 block text-sm text-muted in-[.fill-layer]:text-accent">{c.sub}</span>
          </FillLink>
        </li>
      ))}
    </ul>
  );
}
