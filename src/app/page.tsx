import Link from "next/link";
import { ScrubText } from "@/components/motion/ScrubText";
import { Animate } from "@/components/motion/Animate";
import { Img } from "@/components/media/Img";
import { HeroSlides } from "@/components/media/HeroSlides";
import { WordRotator } from "@/components/motion/WordRotator";
import { CountUp } from "@/components/motion/CountUp";
import { Button, Arrow } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqList, PricingCards, ProcessSteps, ReelsStrip, SectionHead, Testimonials } from "@/components/sections/Shared";
import { brands, homeFeatures, homeProcess, proofStats } from "@/content/company";
import { faqById } from "@/content/faqs";
import { services } from "@/content/services";
import { media, pick } from "@/lib/media";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Architects, Builders & Interior Designers in Bangalore | Space N Scape",
  absoluteTitle: true,
  description:
    "Your home designed, built and furnished by one team in Bengaluru, without the chaos. Turnkey house construction from ₹1,950/sq.ft, interiors from ₹3.99 lakh, 5-year warranty. Since 2014.",
  path: "/",
  keywords: [
    "architects in bangalore",
    "architects in bengaluru",
    "interior designers in bangalore",
    "interior designers in bengaluru",
    "house construction in bangalore",
    "construction company in bangalore",
    "home builders in bangalore",
    "turnkey home builders bangalore",
    "design and build company bangalore",
    "3d elevation design bangalore",
    "architects in uttarahalli",
    "architects in jp nagar",
    "architects in banashankari",
    "space n scape",
    "space n scape architects",
  ],
});

/*
 * Page order follows the visitor's decision: promise (hero) → proof → problem → solution →
 * how it works → objections (FAQs). The closing call to action and full link set live in the
 * global <Footer />.
 */

/** Hero proof: three quick, verified signals. TODO(client): swap "1 · Team" for the Google rating once confirmed. */
const heroProof = [
  ["2014", "Founded"],
  ["5 yrs", "Warranty"],
  ["1", "Team, concept to keys"],
];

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

const pains = [
  { title: "Budgets that balloon", body: "Vague quotes turn into “extras” halfway through the build." },
  { title: "Months of delay", body: "Each team waits on, and blames, the next." },
  { title: "Mistakes nobody caught", body: "Found after the plaster is up, and paid for by you." },
];

/** Ordered by the objections people raise first: cost, commitment, overruns, delays, changes. */
const homeFaqs = ["interior-cost", "design-cost", "free-consult", "estimate-vs-final", "delays", "changes", "warranty", "design-only", "vaastu"].map(faqById);

export default function Home() {
  return (
    <Animate>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* ---------------- 1. HERO: result + without the fear ---------------- */}
      <section data-hero aria-labelledby="hero-title" className="relative flex min-h-[calc(100svh-3rem)] items-end overflow-hidden bg-ink text-paper lg:min-h-svh">
        <div data-hero-media className="absolute inset-0">
          <div className="settle absolute inset-0">
            <Img item={media("_hero/hero-elevation")} alt="Modern house elevation at dusk designed by Space N Scape" sizes="100vw" priority className="object-cover object-[55%_center] sm:object-center" />
          </div>
          <HeroSlides slides={[media("_hero/hero-living-room"), media("_hero/hero-bedroom")]} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-ink/60 lg:via-ink/25" />

        {/* copy fills the hero: mobile auto-distributes space above headline and evenly around the CTA buttons; desktop keeps the 12-col bottom bar */}
        <div data-hero-copy className="wrap relative flex flex-col self-stretch pt-22 pb-2 sm:pt-28 lg:pt-32 lg:pb-14">
          <div className="mt-auto lg:my-auto">
            <h1 id="hero-title">
              <span className="eyebrow fade-late text-[0.6rem] tracking-[0.1em] text-paper/85 sm:text-xs sm:tracking-[0.18em]">Architects · Builders · Interior designers in Bengaluru</span>
              <span className="display mt-3.5 block text-[clamp(2.45rem,11.2vw,2.95rem)] leading-[0.98] sm:mt-6 sm:text-[4rem] lg:text-[clamp(2.55rem,7.6vw,9rem)] lg:leading-[0.95]">
                {/* the verb cycles: designed → built → furnished, each "without the chaos" */}
                <span className="rise-line">
                  <span>
                    Your home, {/* phones: the verb gets its own line, so a longer word never reflows mid-animation */}
                    <br className="sm:hidden" />
                    <WordRotator words={["designed", "built", "furnished"]} />
                  </span>
                </span>
                <span className="rise-line">
                  <span style={{ animationDelay: "0.12s" }}>
                    <em>without the chaos.</em>
                  </span>
                </span>
              </span>
            </h1>
            <p className="lede fade-late mt-6 max-w-xl text-[0.98rem] leading-relaxed text-paper/85 lg:hidden">
              One team designs, builds and furnishes your home. Itemised costs, daily site supervision, one contract.
            </p>
          </div>

          <div className="fade-late contents lg:mt-12 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8 lg:border-t lg:border-paper/20 lg:pt-8">
            <p className="lede hidden max-w-xl text-paper/80 lg:col-span-5 lg:block">
              One team designs, builds and furnishes your home. Itemised costs, daily site supervision, one contract.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-paper/20 pt-6 text-sm sm:gap-4 lg:col-span-4 lg:col-start-6 lg:mt-0 lg:border-0 lg:pt-0">
              {heroProof.map(([v, k]) => (
                <div key={k}>
                  <dt className="sr-only">{k}</dt>
                  <dd className="display text-3xl sm:text-4xl">{v}</dd>
                  <dd className="mt-0.5 text-[0.65rem] leading-tight text-accent-soft sm:mt-1 sm:text-xs">{k}</dd>
                </div>
              ))}
            </dl>
            <div className="my-auto flex flex-col gap-3 py-2 sm:flex-row lg:col-span-3 lg:col-start-10 lg:my-0 lg:flex-col lg:py-0">
              <Button href="/contact" variant="light" className="w-full sm:w-auto lg:w-full">
                Book a free consultation
              </Button>
              <Button href="/projects" variant="outline-light" className="w-full sm:w-auto lg:w-full">
                See our work
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 2. SOCIAL PROOF: stats, (brands), reviews, results, reels ---------------- */}
      <section aria-labelledby="proof-title" className="wrap pt-16 lg:pt-28">
        <h2 id="proof-title" className="sr-only">
          Why families trust Space N Scape
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-ink/12 py-10 lg:grid-cols-4 lg:py-14">
          {proofStats.map((s, i) => (
            <div key={s.label} data-reveal style={{ ["--d" as string]: `${i * 0.06}s` }}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="display text-5xl lg:text-6xl">
                <CountUp value={s.value} />
              </dd>
              <dd className="mt-2 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
        {brands.length > 0 && (
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12" data-reveal>
            <p className="eyebrow shrink-0 text-muted">We build with</p>
            <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
              {brands.map((b) => (
                <li key={b.name} className="relative h-8 w-28 opacity-70 grayscale">
                  <Img item={media(b.logo)} alt={b.name} sizes="112px" className="object-contain" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <Testimonials />

      <section aria-labelledby="results-title" className="wrap pb-16 lg:pb-40">
        <SectionHead
          id="results-title"
          eyebrow="Results"
          title={
            <>
              Real homes. <em>Real results.</em>
            </>
          }
          aside={
            <p className="leading-relaxed">
              Finished homes by our team, from the elevation to the last cushion.{" "}
              <Link href="/projects" className="link-u inline-flex items-center gap-1.5 font-semibold text-accent-deep">
                See all work <Arrow className="text-ink" />
              </Link>
            </p>
          }
        />
        <ul className="mt-12 columns-1 gap-6 sm:columns-2 lg:mt-16 lg:columns-3 lg:gap-8">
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

      <ReelsStrip title="Watch homes come together." />

      {/* ---------------- 3. PROBLEM: the real cost of doing it the usual way ---------------- */}
      <section aria-labelledby="problem-title" className="wrap grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-36">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-muted" data-reveal>
              The problem
            </p>
            <h2 id="problem-title" className="display display-md mt-5" data-split>
              Why home builds <em>usually slip.</em>
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-muted" data-reveal>
              Three separate teams, three separate budgets, and nobody accountable when timelines and quality drift.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ScrubText className="display display-sm max-w-5xl lg:text-[3.1rem] lg:leading-[1.12]">
            Building a home in Bengaluru usually means juggling an architect, a contractor and an interior designer. Three
            teams, three bills, and nobody accountable when it slips.
          </ScrubText>

          {/* the pains sit right under the statement, so both are read together; the site photos follow */}
          <div className="mt-12 lg:mt-16">
            <ol className="grid gap-8 border-t border-ink/12 pt-8 sm:grid-cols-3 sm:gap-6 lg:gap-10">
              {pains.map((p, i) => (
                <li key={p.title} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
                  <span className="display text-2xl text-accent-deep">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display mt-3 text-2xl lg:text-3xl">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 leading-relaxed font-semibold" data-reveal>
              We hear it from family after family. So we built the fix.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg" data-reveal>
              <div data-parallax="6" className="absolute inset-0">
                <Img item={pick("construction", 7)} alt="Foundation reinforcement cages laid along a trench on a house construction site" sizes="(min-width: 1024px) 35vw, 50vw" className="object-cover" />
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg" data-reveal>
              <div data-parallax="6" className="absolute inset-0">
                <Img item={pick("construction", 12)} alt="Column reinforcement and formwork on a Space N Scape site" sizes="(min-width: 1024px) 35vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 4. SOLUTION: the three disciplines (pinned horizontal on desktop) ---------------- */}
      {/* touch tablets (and reduced motion) get the desktop row without the scroll-pinned motion: let it swipe sideways */}
      <section
        data-hscroll
        aria-labelledby="disciplines-title"
        className="no-scrollbar overflow-hidden bg-ink text-paper lg:pointer-coarse:overflow-x-auto lg:motion-reduce:overflow-x-auto"
      >
        <div data-hscroll-track className="flex flex-col gap-12 py-16 lg:h-svh lg:pointer-fine:h-dvh lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:py-0 lg:pr-[8vw]">
          <div className="wrap shrink-0 lg:w-[38vw] lg:max-w-none lg:pr-0">
            <p className="eyebrow text-paper/60">The solution</p>
            <h2 id="disciplines-title" className="display display-lg mt-6">
              One team. <em>Concept to keys.</em>
            </h2>
            <p className="mt-8 max-w-md leading-relaxed text-paper/65">
              Architecture, construction and interiors under one roof and one contract, with one person accountable for all
              of it.
            </p>
          </div>
          {services.map((s) => {
            const [cat, n, alt] = disciplineImages[s.slug];
            return (
              // data-focus: the card at the centre of the screen gets .is-focus (red numeral and link)
              <article key={s.slug} data-focus className="group/focus wrap shrink-0 lg:w-[62vw] lg:max-w-none lg:px-0 xl:w-[56vw]">
                <Link href={`/services/${s.slug}`} className="group grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-[4/5]">
                    <Img item={pick(cat, n)} alt={alt} sizes="(min-width: 1024px) 34vw, 100vw" eager className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-105" />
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

      {/* ---------------- 4b. FEATURES: feature → benefit → visual ---------------- */}
      <section aria-labelledby="features-title" className="wrap py-16 lg:py-40">
        <SectionHead
          id="features-title"
          eyebrow="Why Space N Scape"
          title={
            <>
              Everything you need. <em>Nothing to chase.</em>
            </>
          }
          aside={<p className="leading-relaxed">Eight reasons families hand us the whole project.</p>}
        />
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16">
          {homeFeatures.map((f, i) => (
            <li key={f.title} data-reveal style={{ ["--d" as string]: `${(i % 4) * 0.06}s` }}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink">
                {f.img ? (
                  <Img item={pick(...f.img)} alt={f.alt ?? ""} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                ) : (
                  <div className="flex h-full flex-col justify-between p-6 text-paper">
                    <span className="text-xs font-semibold tracking-[0.2em] text-accent-soft uppercase">Starting at</span>
                    <span>
                      <span className="display block text-5xl">₹1,950</span>
                      <span className="mt-1 block text-sm text-paper/65">per sq.ft · 2BHK interiors from ₹3.99 L</span>
                    </span>
                  </div>
                )}
              </div>
              <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-accent-deep">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-2 text-2xl lg:text-[1.7rem]">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.benefit}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------------- 4c. PRICING (proof for "upfront pricing") ---------------- */}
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

      {/* ---------------- 5. HOW IT WORKS ---------------- */}
      <ProcessSteps
        steps={homeProcess}
        eyebrow="How it works"
        title={
          <>
            Four steps. <em>Zero guesswork.</em>
          </>
        }
        lede="You see the design and the full, itemised cost before you sign the build agreement."
      />

      {/* ---------------- 6. FAQs: objections, answered ---------------- */}
      <section aria-labelledby="faq-title" className="wrap grid gap-10 border-t border-ink/12 py-16 lg:grid-cols-12 lg:gap-12 lg:py-36">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-muted" data-reveal>
              FAQs
            </p>
            <h2 id="faq-title" className="display display-md mt-5" data-split>
              Questions? <em>Answered.</em>
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-muted" data-reveal>
              Cost, timelines, changes, and what happens if something goes wrong. Since {site.founded}, we&apos;ve heard them all.
            </p>
            <Link href="/faqs" className="link-u mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-deep" data-reveal>
              More pricing &amp; FAQs <Arrow className="text-ink" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={homeFaqs} />
        </div>
      </section>

      {/* 7. Final CTA and 8. Footer: the global <Footer /> */}
    </Animate>
  );
}
