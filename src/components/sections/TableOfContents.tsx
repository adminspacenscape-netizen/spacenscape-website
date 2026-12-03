"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

export type TocItem = {
  id: string;
  label: string;
};

/** Heading offset matching Prose `scroll-mt-28` (112px) so headings clear the header. */
const HEADING_OFFSET = 112;
const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

/** Sticky table of contents with scroll-spy highlighting for the active section. */
export function TableOfContents({ items, label = "Contents" }: { items: TocItem[]; label?: string }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);
  const pinnedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!items.length) return;

    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (hashId && items.some((item) => item.id === hashId)) {
      pinnedIdRef.current = hashId;
    } else {
      pinnedIdRef.current = null;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      if (pinnedIdRef.current) {
        setActiveId(pinnedIdRef.current);
        return;
      }

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId(items[items.length - 1].id);
        return;
      }

      const threshold = 160;
      let current = items[0].id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    const releasePinned = () => {
      if (!pinnedIdRef.current) return;
      pinnedIdRef.current = null;
      onScroll();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) releasePinned();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && e.target instanceof Node && navRef.current.contains(e.target)) return;
      releasePinned();
    };

    const onHashChange = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (id && items.some((item) => item.id === id)) {
        pinnedIdRef.current = id;
        setActiveId(id);
      } else {
        pinnedIdRef.current = null;
        update();
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("wheel", releasePinned, { passive: true });
    window.addEventListener("touchmove", releasePinned, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", releasePinned);
      window.removeEventListener("touchmove", releasePinned);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [items]);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    e.stopPropagation();

    pinnedIdRef.current = id;
    setActiveId(id);

    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - HEADING_OFFSET);
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(top, { immediate: reduced });
    } else {
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <nav ref={navRef} aria-label={label} className="lg:sticky lg:top-32">
      <p className="eyebrow text-muted">{label}</p>
      <ol className="mt-5 space-y-3 border-l border-ink/12 text-sm">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                onClick={(e) => handleClick(e, item.id)}
                className={`-ml-px block border-l-2 pl-4 leading-snug transition-colors duration-300 ${
                  active ? "border-accent font-semibold text-accent-deep" : "border-transparent text-muted hover:border-accent/50 hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

