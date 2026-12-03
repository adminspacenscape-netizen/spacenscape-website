import { Fragment } from "react";

/**
 * A statement whose words turn from faint to full ink as it scrolls through the viewport.
 * The words are split here on the server: desktop scrubs them with GSAP, phones with a
 * CSS scroll-driven animation (see .scrub-w in globals.css), and without either it is plain text.
 */
export function ScrubText({ children, className = "" }: { children: string; className?: string }) {
  const words = children.trim().split(/\s+/);
  return (
    <p className={className} data-scrub-words>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="scrub-w">{w}</span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </p>
  );
}
