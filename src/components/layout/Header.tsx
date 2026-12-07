"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "@/components/ui/Logo";
import { nav, site, whatsappLink } from "@/lib/site";
import { CaretDownIcon, CheckIcon } from "@/components/ui/Icons";

/** A nav item is active on its own page and on any page beneath it ("/" only on the home page). */
const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/** Thin brand-red rule under the active top-level item, expanding from center. */
function ActiveRule({ on }: { on: boolean }) {
  return (
    <m.span
      aria-hidden
      initial={{ scaleX: 0 }}
      animate={{ scaleX: on ? 1 : 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "center" }}
      className="absolute inset-x-4 bottom-1.5 h-0.5 rounded-full bg-accent"
    />
  );
}

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 48);
    // only react to a clear change of direction: smooth scrolling eases out in 1–2px steps
    if (y < 320 || y < prev - 4) setHidden(false);
    else if (y > prev + 4 && !open) setHidden(true);
  });

  // close the menu on navigation (the header stays mounted across routes)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const lenis = window.__lenis;
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const hasDarkHero =
    pathname === "/" || pathname === "/about" || pathname === "/services" || pathname.startsWith("/services/");
  const overHero = !solid && !open && hasDarkHero;

  return (
    <>
      <m.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,backdrop-filter] duration-500 ${
          // over a photo: a soft dark fade behind the bar keeps the white links readable on bright images
          overHero ? "bg-linear-to-b from-ink/45 to-transparent text-white" : open ? "text-paper" : solid ? "bg-paper/95 text-ink backdrop-blur-sm" : "text-ink"
        }`}
      >
        <div className="wrap flex h-18 items-center justify-between gap-6 lg:h-22">
          <div className="relative z-10 lg:flex-1">
            <Link href="/" className="inline-block text-[0.82rem] lg:text-[0.95rem]">
              <Logo />
            </Link>
          </div>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return item.children ? (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.82rem] tracking-wide ${active ? "font-semibold opacity-100" : "font-medium opacity-90 hover:opacity-100"}`}
                    aria-haspopup="true"
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                    <CaretDownIcon aria-hidden className="size-3 transition-transform duration-300 group-hover:rotate-180" />
                    <ActiveRule on={active} />
                  </Link>
                  <div className="invisible absolute top-full left-1/2 w-80 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="space-y-1 rounded-2xl bg-paper p-2 text-ink shadow-[0_30px_80px_-20px_rgba(17,16,14,0.35)]">
                      {item.children.map((c) => {
                        const current = isActive(pathname, c.href);
                        return (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={current ? "page" : undefined}
                              className={`relative flex items-center justify-between gap-4 rounded-xl py-3 pr-4 pl-5 transition-colors ${
                                current ? "bg-ink/[0.07]" : "hover:bg-paper-2"
                              }`}
                            >
                              {current && <span aria-hidden className="absolute top-3 bottom-3 left-2 w-0.5 rounded-full bg-accent" />}
                              <span>
                                <span className="block text-sm font-semibold">{c.label}</span>
                                <span className="block text-xs text-muted">{c.note}</span>
                              </span>
                              {current && <CheckIcon aria-hidden className="size-4 shrink-0 text-accent-deep" />}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[0.82rem] tracking-wide ${active ? "font-semibold opacity-100" : "font-medium opacity-90 hover:opacity-100"}`}
                >
                  {item.label}
                  <ActiveRule on={active} />
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 flex items-center justify-end gap-3 lg:flex-1">
            <a
              href={`tel:${site.phones[0].tel}`}
              className={`hidden text-[0.82rem] font-medium tracking-wide opacity-90 transition-colors duration-300 hover:opacity-100 xl:block ${
                overHero ? "hover:text-accent-soft" : "hover:text-accent-deep"
              }`}
            >
              {site.phones[0].display}
            </a>
            <Link
              href="/contact"
              className={`hidden rounded-full border px-5 py-2.5 text-[0.8rem] font-semibold tracking-wide transition-colors duration-500 sm:inline-flex ${
                overHero ? "border-accent text-white hover:bg-accent" : "border-accent-deep bg-accent-deep text-white hover:border-[#a82231] hover:bg-[#a82231]"
              }`}
            >
              Free consultation
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative -mr-2 grid size-11 place-items-center lg:hidden"
            >
              <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[45] flex flex-col bg-ink pt-22 text-paper lg:hidden"
            data-lenis-prevent
          >
            <nav aria-label="Mobile" className="wrap flex-1 overflow-y-auto">
              <ul className="space-y-1">
                {[...nav.flatMap((n) => [n, ...(n.children ?? []).map((c) => ({ ...c, sub: true }))])].map((item, i) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      // tapping the page you're already on: close the menu (the route won't change to do it)
                      onClick={() => setOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`flex items-center gap-3 py-1.5 transition-colors ${
                        "sub" in item ? "pl-6 text-base sm:text-lg" : "display text-[2.15rem] leading-tight sm:text-[2.6rem]"
                      } ${pathname === item.href ? "text-paper" : "sub" in item ? "text-paper/55" : "text-paper/75"}`}
                    >
                      {item.label}
                      {pathname === item.href && <span aria-hidden className="size-2 shrink-0 rounded-full bg-accent" />}
                    </Link>
                  </m.li>
                ))}
              </ul>
            </nav>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="wrap grid grid-cols-2 gap-3 border-t border-paper/15 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-sm"
            >
              <a href={`tel:${site.phones[0].tel}`} className="rounded-full border border-paper/30 px-4 py-3 text-center">
                Call us
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="rounded-full bg-paper px-4 py-3 text-center font-semibold text-ink">
                WhatsApp
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
