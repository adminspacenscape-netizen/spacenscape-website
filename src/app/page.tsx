import Link from "next/link";
import { ScrubText } from "@/components/motion/ScrubText";
import { Animate } from "@/components/motion/Animate";
import { Img } from "@/components/media/Img";
import { HeroSlides } from "@/components/media/HeroSlides";
import { WordRotator } from "@/components/motion/WordRotator";
import { Button, Arrow } from "@/components/ui/Button";
import { WorkIndex } from "@/components/sections/WorkIndex";
import { PricingCards, ProcessSteps, ReelsStrip, SectionHead, Testimonials } from "@/components/sections/Shared";
import { PostCard } from "@/components/blog/PostCard";
import { sortedPosts } from "@/content/blog";
import { categories } from "@/content/categories";
import { services } from "@/content/services";
import { media, mediaInCategory, pick } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Architects, Builders & Interior Designers in Bangalore | Space N Scape",
  absoluteTitle: true,
  description:
    "Space N Scape designs, builds and furnishes homes in Bengaluru: architecture and 3D elevations, turnkey house construction from ₹1,950/sq.ft, and interiors from ₹3.99 lakh. Since 2014.",
  path: "/",
  keywords: [
    "architects in bangalore",
    "interior designers in bangalore",
    "house construction in bangalore",
    "turnkey home builders bangalore",
    "3d elevation design",
    "space n scape",
  ],
});

const disciplineImages: Record<string, [string, number, string]> = {
  architecture: ["elevations", 3, "Contemporary house elevation with landscaped front yard"],
  construction: ["construction", 3, "Space N Scape engineers inspecting reinforcement on site"],
  "interior-design": ["living-room", 8, "Bright living room with TV unit and jaali partition"],
};

/*
 * Masonry: listed column by column. Each column's frames add up to the same height
 * (4:5 + 4:3 = 4:3 + 4:5 = 1:1 + 1:1, each two widths tall), so on desktop the three columns
 * start staggered and finish level, with no holes.
 */
const showcase: { img: [string, number]; label: string; href: string; alt: string; frame: string }[] = [
  { img: ["living-room", 16], label: "Family living room", href: "/projects/living-room", alt: "Living room with blue sofas, wooden ceiling cove and patterned rug", frame: "aspect-[4/5]" },
  { img: ["elevations", 58], label: "Contemporary family residence", href: "/projects/elevations", alt: "Contemporary three-storey family residence with landscaped frontage", frame: "aspect-[4/3]" },
  { img: ["elevations", 17], label: "Long-span villa at dusk", href: "/projects/elevations", alt: "Wide modern villa elevation with warm lighting at dusk", frame: "aspect-[4/3]" },
  { img: ["dining", 1], label: "Double-height dining", href: "/projects/dining", alt: "Double-height dining room with marble feature wall and pendant light", frame: "aspect-[4/5]" },
  { img: ["kitchen", 14], label: "Island kitchen", href: "/projects/kitchen", alt: "Dark modular kitchen with island seating", frame: "aspect-square" },
  { img: ["bedroom", 22], label: "Master bedroom", href: "/projects/bedroom", alt: "Master bedroom with tall tufted headboard and pendant lights", frame: "aspect-square" },
];

export default function Home() {
  const total = categories.reduce((n, c) => n + mediaInCategory(c.slug).length, 0);
  const workRows = categories.map((c) => ({
    slug: c.slug,
    label: c.label,
    short: c.short,
    count: mediaInCategory(c.slug).length,
    cover: pick(c.slug, c.cover),
    alt: `${c.alt}`,
  }));

  return (
    <Animate>
      {/* ---------------- HERO ---------------- */}
      <section data-hero aria-labelledby="hero-title" className="relative flex min-h-[calc(100svh-3rem)] items-end overflow-hidden bg-ink text-paper lg:min-h-svh">
        <div data-hero-media className="absolute inset-0">
          <div className="settle absolute inset-0">
            <Img item={media("_hero/hero-elevation")} alt="Modern house elevation at dusk designed by Space N Scape" sizes="100vw" priority className="object-cover object-[55%_center] sm:object-center" />
          </div>
          <HeroSlides slides={[media("_hero/hero-living-room"), media("_hero/hero-bedroom")]} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-ink/60 lg:via-ink/25" />

        {/* copy fills the hero: mobile auto-distributes space above headline and evenly around the CTA button; desktop keeps the 12-col bottom bar */}
        <div data-hero-copy className="wrap relative flex flex-col self-stretch pt-22 pb-2 sm:pt-28 lg:pt-32 lg:pb-14">
          <div className="mt-auto lg:my-auto">
            <h1 id="hero-title">
              <span className="eyebrow fade-late text-[0.6rem] tracking-[0.1em] text-paper/85 sm:text-xs sm:tracking-[0.18em]">Architects · Builders · Interior designers in Bengaluru</span>
              <span className="display mt-3.5 block text-[clamp(2.45rem,11.2vw,2.95rem)] leading-[0.98] sm:mt-6 sm:text-[4rem] lg:text-[clamp(2.55rem,8.8vw,10rem)] lg:leading-[0.95]">
                {/* the two verbs cycle together: built & finished → crafted & furnished → planned & delivered */}
                <span className="rise-line">
                  <span>
                    Designed, <WordRotator words={["built", "crafted", "planned"]} />
                  </span>
                </span>
                <span className="rise-line">
                  <span style={{ animationDelay: "0.12s" }}>
                    &amp; <WordRotator words={["finished", "furnished", "delivered"]} offset={180} />{" "}
                    {/* phones: own line, so a longer verb never pushes it down mid-animation */}
                    <br className="sm:hidden" />
                    <em>with trust.</em>
                  </span>
                </span>
              </span>
            </h1>
            <p className="lede fade-late mt-6 max-w-xl text-[0.98rem] leading-relaxed text-paper/85 lg:hidden">
              One team for your whole home: floor plans and 3D elevations, construction with daily supervision, and turnkey
              interiors. Since {site.founded}.
            </p>
          </div>

          <div className="fade-late contents lg:mt-12 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8 lg:border-t lg:border-paper/20 lg:pt-8">
            <p className="lede hidden max-w-xl text-paper/80 lg:col-span-6 lg:block">
              One team for your whole home: floor plans and 3D elevations, construction with daily supervision, and turnkey
              interiors. Since {site.founded}.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-paper/20 pt-6 text-sm sm:gap-4 lg:col-span-4 lg:col-start-7 lg:mt-0 lg:border-0 lg:pt-0">
              {[
                ["2014", "Founded"],
                ["5 yrs", "Warranty"],
                ["1", "Team, concept to keys"],
              ].map(([v, k]) => (
                <div key={k}>
                  <dt className="sr-only">{k}</dt>
                  <dd className="display text-3xl sm:text-4xl">{v}</dd>
                  <dd className="mt-0.5 text-[0.65rem] leading-tight text-accent-soft sm:mt-1 sm:text-xs">{k}</dd>
                </div>
              ))}
            </dl>
            <div className="my-auto flex gap-3 py-2 lg:col-span-2 lg:my-0 lg:justify-end lg:py-0">
              <Button href="/projects" variant="light" className="w-full sm:w-auto">
                See our work
              </Button>
            </div>
          </div>
        </div>

      </section>

      {/* ---------------- INTRO ---------------- */}
      <section aria-label="About Space N Scape" className="wrap grid gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-44">
        <p className="eyebrow text-muted lg:col-span-3" data-reveal>
          The studio
        </p>
        <ScrubText className="display display-sm max-w-5xl lg:col-span-9 lg:text-[3.4rem] lg:leading-[1.12]">
          Space N Scape is a design-and-build studio in Bengaluru. Since 2014, our architects, engineers and interior
          designers have planned, built and furnished homes for families across South India, as one team, under one
          contract, from the first sketch to the keys.
        </ScrubText>

        {/* site → finished home → furnished interior: one photo per stage, all in one row */}
        <div className="relative hidden overflow-hidden rounded-lg lg:col-span-3 lg:mt-6 lg:block" data-reveal>
          <div data-parallax="8" className="absolute inset-0">
            <Img item={pick("living-room", 38)} alt="Study corner with a wooden desk and wall panelling, designed by Space N Scape" sizes="25vw" className="object-cover" />
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-9 lg:mt-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg sm:mt-20" data-reveal>
            <div data-parallax="8" className="absolute inset-0">
              <Img item={pick("construction", 12)} alt="Column reinforcement and formwork on a Space N Scape site" sizes="(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <div data-parallax="8" className="absolute inset-0">
                <Img item={pick("elevations", 56)} alt="Contemporary home elevation lit up at night" sizes="(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              From the site to the finish: the same team that draws your home supervises its construction and installs its
              interiors.
            </p>
            <Link href="/about" className="link-u mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-deep">
              Our story <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- DISCIPLINES (pinned horizontal on desktop) ---------------- */}
      {/* touch tablets (and reduced motion) get the desktop row without the scroll-pinned motion: let it swipe sideways */}
      <section
        data-hscroll
        aria-labelledby="disciplines-title"
        className="no-scrollbar overflow-hidden bg-ink text-paper lg:pointer-coarse:overflow-x-auto lg:motion-reduce:overflow-x-auto"
      >
        <div data-hscroll-track className="flex flex-col gap-12 py-16 lg:h-svh lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:py-0 lg:pr-[8vw]">
          <div className="wrap shrink-0 lg:w-[38vw] lg:max-w-none lg:pr-0">
            <p className="eyebrow text-paper/60">What we do</p>
            <h2 id="disciplines-title" className="display display-lg mt-6">
              Three disciplines. <em>One team.</em>
            </h2>
            <p className="mt-8 max-w-md leading-relaxed text-paper/65">
              Most homeowners juggle an architect, a contractor and an interior designer, and spend months coordinating them.
              With us there is one team and one contract, and one person accountable for all of it.
            </p>
          </div>
          {services.map((s) => {
            const [cat, n, alt] = disciplineImages[s.slug];
            return (
              // data-focus: the card at the centre of the screen gets .is-focus (red numeral and link)
              <article key={s.slug} data-focus className="group/focus wrap shrink-0 lg:w-[62vw] lg:max-w-none lg:px-0 xl:w-[56vw]">
                <Link href={`/services/${s.slug}`} className="group grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-[4/5]">
                    <Img item={pick(cat, n)} alt={alt} sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col justify-between gap-6 lg:py-2">
                    <span
                      aria-hidden
                      data-n={s.index}
                      className="display hidden text-[7.5rem] leading-[0.76] tracking-[-0.04em] text-paper/15 transition-colors duration-700 select-none group-[.is-focus]/focus:text-accent/45 before:content-[attr(data-n)] sm:text-[9.5rem] lg:block lg:text-[12rem] xl:text-[15.5rem] 2xl:text-[17.5rem]"
                    />
                    <div className="mt-auto">
                      {/* phones and tablets: title left, the big numeral on the same line to its right; desktop shows it above.
                          Drawn as generated content: purely decorative, so not read out or contrast-checked as text */}
                      <div className="flex items-end justify-between gap-4">
                        <h3 className="display text-5xl lg:text-6xl">{s.name}</h3>
                        <span
                          aria-hidden
                          data-n={s.index}
                          className="display -mb-[0.08em] shrink-0 text-[7.5rem] leading-[0.76] tracking-[-0.04em] text-paper/15 transition-colors duration-700 select-none group-[.is-focus]/focus:text-accent/45 before:content-[attr(data-n)] sm:text-[9.5rem] lg:hidden"
                        />
                      </div>
                      <p className="mt-4 leading-relaxed text-paper/70">{s.summary}</p>
                      <ul className="mt-6 space-y-2 border-t border-paper/15 pt-5 text-sm text-paper/75">
                        {s.offerings.slice(0, 4).map((o) => (
                          <li key={o.title}>{o.title}</li>
                        ))}
                      </ul>
                      {/* a lighter brand red, so the focused link still reads at 4.5:1 on the dark background */}
                      <span className="mt-7 inline-flex items-center gap-3 text-sm font-semibold transition-colors duration-500 group-[.is-focus]/focus:text-accent-soft">

                        Explore {s.name.toLowerCase()} <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------------- WORK INDEX ---------------- */}
      <section aria-labelledby="work-title" className="wrap py-16 lg:py-40">
        <SectionHead
          id="work-title"
          eyebrow="Our work"
          title={
            <>
              Browse by room, <em>or by stage.</em>
            </>
          }
          aside={
            <p className="leading-relaxed">
              {total} designs and site photographs, organised the way you plan a home: from the elevation to the kitchen.
            </p>
          }
        />
        <div className="mt-10 lg:mt-16" data-reveal>
          <WorkIndex rows={workRows} />
        </div>
      </section>

      {/* ---------------- SHOWCASE ---------------- */}
      <section aria-label="Selected projects" className="wrap pb-16 lg:pb-40">
        <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3 lg:gap-8">
          {showcase.map((s) => (
            <li key={s.label} className="mb-10 break-inside-avoid lg:mb-12">
              <Link href={s.href} className="group block" data-reveal>
                <div className={`relative overflow-hidden rounded-lg ${s.frame}`} data-clip>
                  <div data-parallax="6" className="absolute inset-0">
                    <Img item={pick(...s.img)} alt={s.alt} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
                  </div>
                </div>
                <p className="mt-4 flex items-center justify-between text-sm text-accent">
                  <span className="font-medium">{s.label}</span>
                  <span className="inline-flex items-center gap-2 text-accent/80 transition-[transform,color] duration-500 group-hover:translate-x-1 group-hover:text-accent">
                    View category <Arrow />
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ReelsStrip />

      <ProcessSteps />

      {/* ---------------- PRICING ---------------- */}
      <section aria-labelledby="pricing-title" className="bg-paper-2 py-16 lg:py-36">
        <div className="wrap">
          <SectionHead
            id="pricing-title"
            eyebrow="Transparent pricing"
            title={
              <>
                Honest numbers, <em>up front.</em>
              </>
            }
            aside={
              <p className="leading-relaxed">
                Starting prices for our most requested work. Every project gets an itemised estimate after a free consultation.{" "}
                <Link href="/faqs" className="link-u inline-flex items-center gap-1.5 font-semibold text-accent-deep">
                  Pricing &amp; FAQs <Arrow className="text-ink" />
                </Link>
              </p>
            }
          />
          <div className="mt-14">
            <PricingCards />
          </div>
        </div>
      </section>

      <Testimonials />

      {/* ---------------- BLOG ---------------- */}
      <section aria-labelledby="blog-title" className="wrap border-t border-ink/12 py-16 lg:py-36">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-muted" data-reveal>
              From the blog
            </p>
            <h2 id="blog-title" className="display display-md mt-5 max-w-3xl" data-split>
              Know what you&apos;re building.
            </h2>
          </div>
          <Link href="/blog" className="link-u inline-flex w-fit items-center gap-2 text-sm font-semibold" data-reveal>
            All articles <Arrow />
          </Link>
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {sortedPosts()
            .slice(0, 3)
            .map((p) => (
              <li key={p.slug} data-reveal>
                <PostCard post={p} />
              </li>
            ))}
        </ul>
      </section>
    </Animate>
  );
}
