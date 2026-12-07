"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { isDesktopMotion, loadGsap } from "./gsap";

declare global {
  interface Window {
    __lenis?: import("lenis").default;
  }
}

/**
 * Lenis smooth scrolling, desktop only, driven by GSAP's ticker so ScrollTrigger and
 * Lenis stay in perfect sync. Touch devices keep native scrolling.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  // back/forward should keep the browser's own scroll restoration, so remember when one happens
  const historyNav = useRef(false);
  useEffect(() => {
    const onPop = () => (historyNav.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (!isDesktopMotion()) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    const timer = window.setTimeout(() => {
      if (cancelled) return;
      Promise.all([import("lenis"), loadGsap()]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return;
        const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
        window.__lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        document.documentElement.classList.add("lenis-on");
        stop = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
          window.__lenis = undefined;
        };
      });
    }, 1);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stop?.();
    };
  }, []);

  // A link to the page you are already on (the logo or "Home" on the home page, a nav item for the
  // current page) is a no-op for Next.js: the route doesn't change, so nothing scrolls. Treat it as
  // "back to top" instead, eased through Lenis on desktop and natively smooth on phones.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || url.hash) return;
      e.preventDefault();
      if (window.location.hash) history.replaceState(history.state, "", url.pathname + url.search);
      const lenis = window.__lenis;
      if (lenis) lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    // capture phase: runs before next/link's own handler, which then sees defaultPrevented and skips the no-op navigation
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // new page → recalculate scroll lengths once layout has settled
  useEffect(() => {
    const lenis = window.__lenis;
    if (!lenis) return;
    // A new page opens at the top. Next.js scrolls the window itself, but Lenis keeps its own
    // scroll target and, if it was still easing from the last wheel turn, carries the old
    // position over to the new page. Reset it instantly (links to #anchors are left alone).
    if (!historyNav.current && !window.location.hash) lenis.scrollTo(0, { immediate: true, force: true });
    historyNav.current = false;
    lenis.resize();
    const id = window.setTimeout(() => loadGsap().then(({ ScrollTrigger }) => ScrollTrigger.refresh()), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
