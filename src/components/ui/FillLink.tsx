"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, PointerEvent } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** classes for the filled state: background and text colour, e.g. "bg-ink text-paper" */
  fill: string;
  /** layout classes for the content (padding, flex…), applied to both layers so they line up exactly */
  inner?: string;
};

/**
 * A link whose hover state grows as a circle from the point where the cursor enters,
 * and shrinks back towards the point where it leaves.
 *
 * The filled state is a second copy of the content, revealed through a circular clip-path,
 * so text is always readable: dark outside the circle, light inside it, at every moment of
 * the transition (no flash of light text on a light card). Inside the content, style the
 * filled copy with the `in-[.fill-layer]:` variant, e.g. `text-muted in-[.fill-layer]:text-paper/60`.
 * Internal hrefs ("/…") use next/link for client-side navigation.
 */
export function FillLink({ fill, inner = "", className = "", children, onPointerEnter, onPointerLeave, ...rest }: Props) {
  const origin = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const radius = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
    el.style.setProperty("--fx", `${x}px`);
    el.style.setProperty("--fy", `${y}px`);
    el.style.setProperty("--fr", `${Math.ceil(radius) + 2}px`);
  };
  const Tag = typeof rest.href === "string" && rest.href.startsWith("/") ? Link : "a";
  return (
    <Tag
      href={rest.href ?? ""}
      {...rest}
      onPointerEnter={(e) => {
        origin(e);
        onPointerEnter?.(e);
      }}
      onPointerLeave={(e) => {
        origin(e);
        onPointerLeave?.(e);
      }}
      className={`group/fill relative block overflow-hidden ${className}`}
    >
      <span className={`block ${inner}`}>{children}</span>
      <span
        aria-hidden
        className={`fill-layer pointer-events-none absolute inset-0 [clip-path:circle(0px_at_var(--fx,50%)_var(--fy,50%))] transition-[clip-path] duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/fill:[clip-path:circle(var(--fr,150%)_at_var(--fx,50%)_var(--fy,50%))] group-focus-visible/fill:[clip-path:circle(150%_at_50%_50%)] ${inner} ${fill}`}
      >
        {children}
      </span>
    </Tag>
  );
}
