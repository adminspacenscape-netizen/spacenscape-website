import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Arrow } from "@/components/ui/Button";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "@/components/ui/Icons";
import { CircleRing } from "@/components/ui/CircleRing";
import { categories } from "@/content/categories";
import { services } from "@/content/services";
import { site, whatsappLink } from "@/lib/site";

const company = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Studio" },
  { href: "/projects", label: "Our work" },
  { href: "/faqs", label: "Pricing & FAQs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 text-paper lg:pb-10">
      {/* closing call to action */}
      <section aria-labelledby="footer-cta" className="wrap border-b border-paper/12 pt-24 pb-20 lg:pt-36 lg:pb-28">
        <p className="eyebrow text-paper/60">Start your home</p>
        <h2 id="footer-cta" className="display display-lg mt-6 max-w-5xl">
          Your home, built right. <em>Without the stress.</em>
        </h2>
        <p className="mt-6 max-w-xl leading-relaxed text-paper/65">Free consultation. Itemised estimate. No obligation.</p>
        {/* one clear action; WhatsApp stays as a quieter text link (and in the mobile contact dock) */}
        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-between gap-6 rounded-full border border-paper bg-paper px-7 py-4 text-sm font-semibold text-ink transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-white sm:justify-center"
          >
            Book a free consultation
            <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="link-u inline-flex w-fit items-center gap-2 text-sm text-paper/75 hover:text-paper">
            or chat with us on WhatsApp
            <Arrow />
          </a>
        </div>
      </section>

      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <Link href="/" className="text-lg">
            <Logo />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60">
            Architects, builders and interior designers in Bengaluru since {site.founded}. One team from the first sketch to
            the keys. <span className="text-paper/85">{site.tagline}.</span>
          </p>
          <div className="mt-8 flex gap-2">
            {[
              { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
              { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
              { href: site.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={`Space N Scape on ${label}`}
                className="group/soc relative grid size-11 place-items-center rounded-full text-paper transition-colors duration-500 hover:bg-accent hover:text-white"
              >
                <CircleRing className="text-paper/25 group-hover/soc:text-accent" />
                <Icon className="relative size-4.5" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Services" className="lg:col-span-2">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-paper/55 uppercase">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-u">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="link-u text-paper/70">
                All services
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Our work" className="lg:col-span-2">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-paper/55 uppercase">Our work</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/projects/${c.slug}`} className="link-u">
                  {c.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/projects" className="link-u text-paper/70">
                All projects
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-paper/55 uppercase">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-u">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2 lg:col-span-3">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-paper/55 uppercase">Visit or call</h3>
          <address className="mt-5 space-y-4 text-sm leading-relaxed not-italic">
            <a href={site.mapsUrl} target="_blank" rel="noopener" className="block text-paper/80 hover:text-paper">
              {site.address.street},<br />
              {site.address.locality}, {site.address.region} {site.address.postalCode}
            </a>
            <p className="flex flex-col gap-1">
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="link-u w-fit text-base">
                  {p.display}
                </a>
              ))}
            </p>
            <a href={`mailto:${site.email}`} className="link-u block w-fit text-base">
              {site.email}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="link-u block w-fit text-paper/80 hover:text-paper">
              WhatsApp us
            </a>
          </address>
        </div>
      </div>

      <div className="wrap">
        <p className="border-t border-paper/12 pt-8 text-xs leading-relaxed text-paper/55">
          Architects, house construction and interior designers serving Bengaluru, including {site.areas.join(", ")}, and
          across South India.
        </p>
        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-paper/55 sm:flex-row">
          <p>© Space N Scape Architects. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link href="/privacy" className="link-u hover:text-paper">
              Privacy policy
            </Link>
            <Link href="/terms" className="link-u hover:text-paper">
              Terms of use
            </Link>
          </nav>
        </div>
      </div>

      {/* oversized wordmark */}
      {/* SVG with textLength, so the full name always spans the page edge to edge */}
      <div aria-hidden className="wrap pointer-events-none mt-12 select-none">
        <svg viewBox="0 0 1000 116" className="block w-full fill-paper/[0.07]">
          <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" className="font-sans font-semibold" style={{ fontSize: 128 }}>
            SPACE <tspan className="fill-accent/45">N</tspan> SCAPE
          </text>
        </svg>
      </div>
    </footer>
  );
}
