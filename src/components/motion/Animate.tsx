"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { isDesktopMotion, loadGsap, prefersReducedMotion, type Gsap } from "./gsap";

/**
 * Wraps a page and animates elements inside it by data attribute, so sections stay
 * server components:
 *
 *   data-reveal              fade + rise when scrolled into view (all devices)
 *   data-split               headline revealed line by line (desktop; fade on mobile)
 *   data-scrub-words         words brighten as you scroll through the paragraph (desktop)
 *   data-parallax="12"       image drifts inside its frame (desktop)
 *   data-hscroll             section pins and its [data-hscroll-track] scrolls sideways (desktop)
 *   data-hero                hero media zooms and copy lifts away on scroll (desktop)
 *   data-draw                line scales in along the section (desktop)
 *   data-clip                image unclips as it enters (desktop)
 *
 * Desktop gets GSAP + ScrollTrigger; phones get a single IntersectionObserver.
 */
export function Animate({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const stopFocus = centreFocus(root); // a colour change, not motion: runs for everyone
    if (prefersReducedMotion()) return stopFocus;
    const stopTimelines = combine(timelines(root), stopFocus);
    if (!isDesktopMotion()) {
      const stopReveals = lightReveals(root);
      return () => {
        stopReveals();
        stopTimelines();
      };
    }

    let cancelled = false;
    let revert: (() => void) | undefined;
    const start = () => {
      if (cancelled) return;
      loadGsap().then((lib) => {
        if (cancelled) return;
        document.documentElement.classList.add("gsap-ready");
        let stopDesktop: () => void = () => {};
        const ctx = lib.gsap.context(() => {
          stopDesktop = desktop(root, lib);
        }, root);
        lib.ScrollTrigger.refresh();
        document.fonts?.ready.then(() => !cancelled && lib.ScrollTrigger.refresh());
        // Pins and scrub ranges are measured once. If anything above them changes height afterwards
        // (late images, reels, fonts, the window), a pin would fire late and the pinned section would
        // jump and leave a gap. Re-measure whenever the page's height really changes, and once on load.
        let lastHeight = root.offsetHeight;
        let debounce = 0;
        const remeasure = () => {
          window.clearTimeout(debounce);
          debounce = window.setTimeout(() => {
            if (cancelled || root.offsetHeight === lastHeight) return;
            lastHeight = root.offsetHeight;
            lib.ScrollTrigger.refresh();
          }, 150);
        };
        const ro = new ResizeObserver(remeasure);
        ro.observe(root);
        const onLoad = () => !cancelled && lib.ScrollTrigger.refresh();
        if (document.readyState !== "complete") window.addEventListener("load", onLoad, { once: true });
        revert = () => {
          ro.disconnect();
          window.clearTimeout(debounce);
          window.removeEventListener("load", onLoad);
          stopDesktop();
          ctx.revert();
        };
      });
    };
    const timer = window.setTimeout(start, 1);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      revert?.();
      stopTimelines();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

const inView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.92;

const combine = (...stops: (() => void)[]) => () => stops.forEach((stop) => stop());

/**
 * [data-focus] elements get .is-focus while they cross the middle of the screen (a small box
 * around the centre), whether the page scrolls down (phones) or the row slides sideways
 * (the pinned desktop track, or a swiped tablet row). Only one is in focus at a time.
 */
function centreFocus(root: HTMLElement) {
  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-focus]"));
  if (!els.length) return () => {};
  const inside = new Set<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? inside.add(e.target) : inside.delete(e.target)));
      const current = els.find((el) => inside.has(el));
      els.forEach((el) => el.classList.toggle("is-focus", el === current));
    },
    { rootMargin: "-45% -45% -45% -45%" },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function lightReveals(root: HTMLElement) {
  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal],[data-split]"));
  // anything already on screen is shown immediately, so nothing flashes
  els.forEach((el) => inView(el) && el.classList.add("is-in"));
  document.documentElement.classList.add("anim-ready");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  els.forEach((el) => !el.classList.contains("is-in") && io.observe(el));
  return () => io.disconnect();
}

function desktop(root: HTMLElement, { gsap, ScrollTrigger, SplitText }: Gsap) {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));
  const cleanups: (() => void)[] = [];

  const unclipMasks = (split: InstanceType<typeof SplitText> | null) => {
    split?.masks.forEach((m) => {
      if (m instanceof HTMLElement) m.style.overflow = "visible";
    });
  };

  // headlines, line by line (with IntersectionObserver fallback so pin/font/resize shifts never leave headings hidden)
  $("[data-split]").forEach((el) => {
    if (inView(el)) return;
    let revealed = false;
    let currentSplit: InstanceType<typeof SplitText> | null = null;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      const lines = currentSplit?.lines ?? [];
      if (!lines.length) return;
      gsap.to(lines, {
        yPercent: 0,
        duration: 1.3,
        stagger: 0.09,
        overwrite: true,
        clearProps: "transform",
        onComplete: () => unclipMasks(currentSplit),
      });
    };

    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) => {
        currentSplit = self;
        if (revealed || inView(el)) {
          revealed = true;
          gsap.set(self.lines, { yPercent: 0, clearProps: "transform" });
          unclipMasks(self);
          return;
        }
        gsap.set(self.lines, { yPercent: 110 });
      },
    });

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once: true,
      onEnter: reveal,
      onEnterBack: reveal,
    });

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    io.observe(el);
    cleanups.push(() => {
      st.kill();
      io.disconnect();
    });
  });

  // generic reveals, batched so groups stagger naturally (with IntersectionObserver safety net)
  const reveals = $("[data-reveal]").filter((el) => !inView(el));
  if (reveals.length) {
    const shown = new WeakSet<Element>();
    const showBatch = (targets: Element[]) => {
      const pending = targets.filter((t) => !shown.has(t));
      if (!pending.length) return;
      pending.forEach((t) => shown.add(t));
      gsap.to(pending, { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.1, overwrite: true, clearProps: "transform,opacity,visibility" });
    };
    gsap.set(reveals, { autoAlpha: 0, y: 56 });
    ScrollTrigger.batch(reveals, {
      start: "top 92%",
      once: true,
      onEnter: showBatch,
      onEnterBack: showBatch,
    });
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        if (hit.length) {
          showBatch(hit);
          hit.forEach((t) => io.unobserve(t));
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    reveals.forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());
  }

  // paragraph that lights up word by word (GPU opacity, locked 1:1 to Lenis scroll)
  // (each word passes through brand red on its way from faint to full ink: a short red band runs along the text)
  $("[data-scrub-words]").forEach((el) => {
    const words = el.querySelectorAll<HTMLElement>(".scrub-w");
    const targets = words.length ? Array.from(words) : SplitText.create(el, { type: "words" }).words;
    const ink = getComputedStyle(el).color;
    const red = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "#e23b4c";
    gsap.set(targets, { opacity: 0.5, color: ink });
    gsap.to(targets, {
      keyframes: { "0%": { opacity: 0.5, color: ink }, "45%": { opacity: 1, color: red }, "100%": { opacity: 1, color: ink } },
      duration: 0.3,
      stagger: 0.05,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true },
    });
  });

  // image parallax inside an overflow-hidden frame
  $("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax || 10);
    gsap.fromTo(
      el,
      { yPercent: -amount, scale: 1 + amount / 50, force3D: true },
      {
        yPercent: amount,
        scale: 1 + amount / 50,
        force3D: true,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  // unclip images as they arrive
  $("[data-clip]").forEach((el) => {
    if (inView(el)) return;
    gsap.fromTo(
      el,
      { clipPath: "inset(14% 10% 14% 10%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%", once: true } },
    );
  });

  // hero: media zooms, copy lifts away
  $("[data-hero]").forEach((hero) => {
    const media = hero.querySelector("[data-hero-media]");
    const copy = hero.querySelector("[data-hero-copy]");
    const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    if (media) tl.to(media, { scale: 1.12, yPercent: 10, force3D: true, ease: "none" }, 0);
    if (copy) tl.to(copy, { yPercent: -24, autoAlpha: 0, force3D: true, ease: "none" }, 0);
  });

  // pinned horizontal scroll (scrub: true stays locked 1:1 with Lenis without double-smoothing lag)
  $("[data-hscroll]").forEach((section) => {
    const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
    if (!track) return;
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    // While the track slides, the cards pass under a still cursor and would keep starting and
    // stopping their 1.6s hover zoom, repainting large images every frame. Switch hover off while
    // it moves and back on once scrolling rests.
    let idle = 0;
    const settle = () => {
      track.style.pointerEvents = "none";
      window.clearTimeout(idle);
      idle = window.setTimeout(() => (track.style.pointerEvents = ""), 180);
    };
    cleanups.push(() => window.clearTimeout(idle));
    gsap.to(track, {
      x: () => -distance(),
      force3D: true,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        // no anticipatePin: Lenis already drives the scroll in step with ScrollTrigger, and pinning early makes a visible snap
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: settle,
        // own compositor layer for the moving track (pinned section stays still, only the track translates)
        onToggle: ({ isActive }) => (track.style.willChange = isActive ? "transform" : ""),
      },
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/**
 * Timelines: the [data-draw] line grows with scroll, and each [data-step] dot turns bold
 * once the tip of the line reaches it (and light again when scrolling back up).
 * The tip sits at 70% of the viewport height. Shared by desktop and phones.
 */
function timelines(root: HTMLElement) {
  const lines = Array.from(root.querySelectorAll<HTMLElement>("[data-draw]"));
  const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
  const stepList = steps.map((el) => el.closest("ol"));
  if (!lines.length && !steps.length) return () => { };
  document.documentElement.classList.add("steps-ready");
  let frame = 0;
  const update = () => {
    frame = 0;
    const tip = window.innerHeight * 0.7;
    // batch all layout reads before DOM writes to prevent forced synchronous reflows
    const lineProgress = lines.map((el) => {
      const r = el.parentElement!.getBoundingClientRect();
      return Math.min(1, Math.max(0, (tip - r.top) / r.height));
    });
    const stepProgress = steps.map((el) => {
      const r = el.getBoundingClientRect();
      return Math.min(1, Math.max(0, (tip - r.top) / r.height));
    });
    lines.forEach((el, idx) => {
      el.style.transform = `scaleY(${lineProgress[idx]})`;
    });
    const on = stepProgress.map((p) => p >= 0.45);
    steps.forEach((el, idx) => {
      const p = stepProgress[idx];
      el.style.setProperty("--step-offset", (100 * (1 - p)).toFixed(2));
      el.classList.toggle("is-on", on[idx]);
      // the active step is the furthest one the line has reached in its own list (its heading turns red)
      const nextInSameList = idx + 1 < steps.length && stepList[idx + 1] === stepList[idx];
      el.classList.toggle("is-active", on[idx] && !(nextInSameList && on[idx + 1]));
    });
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
