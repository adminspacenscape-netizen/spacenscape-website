"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
const WIDTH_EASE = { duration: 0.35, ease: [0.16, 1, 0.3, 1] } as const;

function DigitSlot({ digit }: { digit: number }) {
  const reduced = useReducedMotion();
  const yPct = useSpring(-digit * 10, { stiffness: 280, damping: 28, mass: 0.7 });
  const y = useTransform(yPct, (v) => `${v}%`);
  const velocity = useVelocity(yPct);
  const filter = useTransform(velocity, (v) => {
    const blur = Math.min(3.5, Math.abs(v) * 0.025);
    return blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : "none";
  });

  useEffect(() => {
    if (reduced) yPct.jump(-digit * 10);
    else yPct.set(-digit * 10);
  }, [digit, reduced, yPct]);

  return (
    <span className="relative -mx-[0.06em] inline-block h-[1.15em] overflow-hidden px-[0.06em] align-baseline leading-[1.15em]">
      {/* fixed width of "0" prevents horizontal jitter across proportional serif digits */}
      <span className="invisible select-none">0</span>
      <m.span
        style={{ y, filter }}
        className="absolute top-0 left-0 flex w-full flex-col items-center will-change-[transform,filter]"
      >
        {DIGITS.map((n) => (
          <span key={n} className="block h-[1.15em] leading-[1.15em]">
            {n}
          </span>
        ))}
      </m.span>
    </span>
  );
}

/** Odometer-style vertical rolling number display with velocity motion blur and smooth width transitions. */
function RollingNumber({ value }: { value: string }) {
  const match = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  const prefix = match ? match[1] : "";
  const num = match ? match[2] : value;
  const suffix = match ? match[3] : "";
  const chars = Array.from(num);

  return (
    <span className="inline-flex items-baseline tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex items-baseline">
        {prefix && <span className="leading-[1.15em] whitespace-pre">{prefix}</span>}
        <AnimatePresence initial={false}>
          {chars.map((ch, i) => {
            const fromRight = chars.length - 1 - i;
            const isDigit = ch >= "0" && ch <= "9";
            return (
              <m.span
                key={isDigit ? `d-${fromRight}` : `s-${fromRight}-${ch}`}
                initial={{ opacity: 0, width: 0, filter: "blur(2px)" }}
                animate={{ opacity: 1, width: "auto", filter: "blur(0px)" }}
                exit={{ opacity: 0, width: 0, filter: "blur(2px)" }}
                transition={WIDTH_EASE}
                className="inline-flex overflow-hidden align-baseline"
              >
                {isDigit ? <DigitSlot digit={Number(ch)} /> : <span className="leading-[1.15em] whitespace-pre">{ch}</span>}
              </m.span>
            );
          })}
        </AnimatePresence>
        <AnimatePresence initial={false}>
          {suffix && (
            <m.span
              key={suffix}
              initial={{ opacity: 0, width: 0, y: "0.35em", filter: "blur(3px)" }}
              animate={{ opacity: 1, width: "auto", y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, width: 0, y: "-0.35em", filter: "blur(3px)" }}
              transition={WIDTH_EASE}
              className="inline-flex overflow-hidden align-baseline leading-[1.15em] whitespace-pre"
            >
              {suffix}
            </m.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}

const BUILD_RATE = 1950; // ₹ per sq.ft, published starting rate
const DESIGN_FEE = 0.03; // 3% of project cost
const INTERIOR_FROM = { "2BHK": 399000, "3BHK": 499000 } as const;

export const inr = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : `₹${Math.round(n).toLocaleString("en-IN")}`;

export function CostEstimator() {
  const id = useId();
  const [mode, setMode] = useState<"build" | "interior">("build");
  const [area, setArea] = useState(2400);
  const [bhk, setBhk] = useState<keyof typeof INTERIOR_FROM>("2BHK");

  // sliding pill behind the active tab: measured from the buttons, moved with CSS (no re-render)
  const pill = useRef<HTMLSpanElement>(null);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  useEffect(() => {
    const place = () => {
      const btn = tabs.current[mode];
      const el = pill.current;
      if (!btn || !el) return;
      const first = !el.dataset.ready;
      if (first) el.style.transition = "none"; // first placement: no slide in from the left
      el.style.width = `${btn.offsetWidth}px`;
      el.style.translate = `${btn.offsetLeft}px 0`;
      el.dataset.ready = "true";
      if (first) {
        void el.offsetWidth;
        el.style.transition = "";
      }
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [mode]);

  const build = area * BUILD_RATE;
  const fee = build * DESIGN_FEE;
  const total = mode === "build" ? build + fee : INTERIOR_FROM[bhk];
  const summary =
    mode === "build"
      ? `Hi Space N Scape, I'd like an estimate to design & build a home of about ${area.toLocaleString("en-IN")} sq.ft (ballpark ${inr(total)}).`
      : `Hi Space N Scape, I'd like an estimate for ${bhk} interiors (packages from ${inr(total)}).`;

  return (
    <div className="rounded-2xl border border-paper/15 p-5 sm:p-10">
      <div role="tablist" aria-label="Project type" className="relative inline-flex rounded-full border border-paper/20 p-1 text-sm">
        <span
          ref={pill}
          aria-hidden
          className="absolute top-1 bottom-1 left-0 rounded-full bg-paper opacity-0 transition-[translate,width] duration-[600ms] ease-[cubic-bezier(0.34,1.36,0.64,1)] data-[ready=true]:opacity-100"
        />
        {(
          [
            ["build", "Design & build"],
            ["interior", "Interiors"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            ref={(el) => {
              tabs.current[k] = el;
            }}
            role="tab"
            type="button"
            aria-selected={mode === k}
            onClick={() => setMode(k)}
            className={`relative rounded-full px-5 py-2.5 transition-colors duration-300 ${mode === k ? "text-ink" : "text-paper/70 hover:text-paper"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div key={mode} className="mt-10 animate-[tab-in_0.6s_cubic-bezier(0.16,1,0.3,1)_both]">
        {mode === "build" ? (
          <div>
            <label htmlFor={`${id}-area`} className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-paper/70">
              Total built-up area
              <output htmlFor={`${id}-area`} className="display text-2xl text-paper sm:text-3xl">
                <RollingNumber value={area.toLocaleString("en-IN")} /> sq.ft
              </output>
            </label>
            <input
              id={`${id}-area`}
              type="range"
              min={800}
              max={8000}
              step={100}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="mt-6 w-full accent-paper"
            />
            <p className="mt-3 text-xs text-paper/55">A G+1 duplex on a 30×40 site is typically 2,200–2,600 sq.ft.</p>
          </div>
        ) : (
          <fieldset>
            <legend className="text-sm text-paper/70">Home size</legend>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {(Object.keys(INTERIOR_FROM) as (keyof typeof INTERIOR_FROM)[]).map((k) => (
                <label
                  key={k}
                  className={`cursor-pointer rounded-xl border px-5 py-4 text-center transition-colors ${bhk === k ? "border-paper bg-paper text-ink" : "border-paper/20 hover:border-paper/60"}`}
                >
                  <input type="radio" name={`${id}-bhk`} value={k} checked={bhk === k} onChange={() => setBhk(k)} className="sr-only" />
                  <span className="display text-3xl">{k}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-paper/55">
              Includes TV unit, modular kitchen with wall units and loft, wardrobes with lofts, pooja/crockery unit and shoe rack.
            </p>
          </fieldset>
        )}
      </div>

      <div className="mt-10 border-t border-paper/15 pt-8" aria-live="polite">
        {mode === "build" && (
          <dl className="mb-6 grid animate-[tab-in_0.6s_cubic-bezier(0.16,1,0.3,1)_both] grid-cols-2 gap-4 text-sm text-paper/65">
            <div>
              <dt>Construction (₹{BUILD_RATE.toLocaleString("en-IN")}/sq.ft)</dt>
              <dd className="mt-1 text-lg text-paper">
                <RollingNumber value={inr(build)} />
              </dd>
            </div>
            <div>
              <dt>Design &amp; consultation (3%)</dt>
              <dd className="mt-1 text-lg text-paper">
                <RollingNumber value={inr(fee)} />
              </dd>
            </div>
          </dl>
        )}
        <p className="text-sm text-paper/65">Starting from approximately</p>
        <p className="display mt-2 text-5xl sm:text-6xl lg:text-7xl">
          <RollingNumber value={inr(total)} />
        </p>
        <a
          href={whatsappLink(summary)}
          target="_blank"
          rel="noopener"
          className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-white sm:w-auto"
        >
          <WhatsAppIcon aria-hidden className="size-5 text-[#1fa855]" />
          Get my detailed estimate on WhatsApp
        </a>
      </div>
    </div>
  );
}
