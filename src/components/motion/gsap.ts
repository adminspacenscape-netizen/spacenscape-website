/**
 * GSAP is loaded on demand, and only on desktop (see `isDesktopMotion`), so phones never
 * download it. Plugins are registered once.
 */
import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextType } from "gsap/SplitText";

export type Gsap = { gsap: typeof GsapType; ScrollTrigger: typeof ScrollTriggerType; SplitText: typeof SplitTextType };

let promise: Promise<Gsap> | null = null;

export function loadGsap(): Promise<Gsap> {
  promise ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]).then(
    ([g, st, sp]) => {
      g.gsap.registerPlugin(st.ScrollTrigger, sp.SplitText);
      g.gsap.defaults({ ease: "expo.out", duration: 1.2 });
      return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger, SplitText: sp.SplitText };
    },
  );
  return promise;
}

export const DESKTOP_MOTION = "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export const isDesktopMotion = () => typeof window !== "undefined" && window.matchMedia(DESKTOP_MOTION).matches;
export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION).matches;
