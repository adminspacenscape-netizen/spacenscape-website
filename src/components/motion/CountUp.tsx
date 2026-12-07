"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A figure whose first number counts up from 0 when it scrolls into view: "18+ yrs" runs
 * 0 → 18 and keeps the "+ yrs" around it. The server renders the final value (no-JS, search
 * engines and reduced motion all see the real figure), and an invisible copy of it holds the
 * width, so the line never shifts while the digits change.
 */
export function CountUp({ value, duration = 1800, className = "" }: { value: string; duration?: number; className?: string }) {
  const match = value.match(/\d+/);
  const target = match ? Number(match[0]) : 0;
  const [n, setN] = useState<number | null>(null); // null = show the final value as rendered
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // already on screen at load (e.g. a restored scroll position): leave the final value alone
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setN(0);
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          const eased = 1 - Math.pow(2, -10 * p); // expo out, like the site's other motion
          setN(p >= 1 ? target : Math.round(target * eased));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  const shown = n === null || !match ? value : value.replace(match[0], String(n));
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-grid">
        <span className="invisible col-start-1 row-start-1">{value}</span>
        <span className="col-start-1 row-start-1">{shown}</span>
      </span>
    </span>
  );
}
