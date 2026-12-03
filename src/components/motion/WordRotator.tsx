"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A word in a headline that cycles through alternatives: the current word slides up and out
 * as the next rises in from below, and the slot's width eases to fit the new word so the
 * rest of the line glides along instead of jumping.
 *
 * Several rotators with the same `interval` stay in step; `offset` staggers them.
 * Only the first word is real text (so the heading reads, and is indexed, as one sentence);
 * the alternatives are drawn with CSS generated content and hidden from screen readers.
 */
export function WordRotator({
  words,
  interval = 3200,
  start = 2600,
  offset = 0,
  className = "",
}: {
  words: string[];
  /** ms each word stays */
  interval?: number;
  /** ms before the first change, so the page's entrance animation finishes first */
  start?: number;
  /** extra ms, to stagger one rotator after another */
  offset?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const box = useRef<HTMLSpanElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const first = window.setTimeout(() => {
      setI((n) => (n + 1) % words.length);
      timer = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    }, start + offset);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [words.length, interval, start, offset]);

  // size the slot to the current word (measured, so it follows the font size at every breakpoint)
  useEffect(() => {
    const w = items.current[i];
    const fit = () => {
      if (box.current && w && w.offsetWidth > 0) {
        box.current.style.width = `${w.offsetWidth}px`;
      }
    };
    fit();
    const ro = typeof ResizeObserver !== "undefined" && w ? new ResizeObserver(fit) : null;
    if (ro && w) ro.observe(w);
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [i]);

  const prev = (i - 1 + words.length) % words.length;
  return (
    <span
      ref={box}
      className={`relative inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom whitespace-nowrap transition-[width] duration-[800ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${className}`}
    >
      {words.map((w, k) => {
        const state = k === i ? "in" : k === prev ? "out" : "next";
        return (
          <span
            key={w}
            ref={(el) => {
              items.current[k] = el;
            }}
            aria-hidden={k === 0 ? undefined : true}
            data-w={k === 0 ? undefined : w}
            className={`inline-block ${k === 0 ? "" : "after:content-[attr(data-w)]"} transition-[translate,opacity,filter] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              state === "in"
                ? "relative translate-y-0 opacity-100 blur-none duration-[700ms] delay-[40ms]"
                : `absolute top-0 left-0 opacity-0 blur-[4px] duration-[450ms] ${state === "out" ? "-translate-y-[105%]" : "translate-y-[105%]"}`
            }`}
          >
            {k === 0 ? w : null}
          </span>
        );
      })}
    </span>
  );
}
