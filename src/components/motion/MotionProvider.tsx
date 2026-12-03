"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// The DOM-animation feature bundle arrives in its own chunk right after hydration;
// `m.*` elements render immediately and start animating once it has loaded.
const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/** Framer Motion with only the DOM-animation features, loaded asynchronously. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
