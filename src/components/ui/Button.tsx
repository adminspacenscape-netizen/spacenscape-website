import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "./Icons";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light" | "outline-light" | "ghost";
  className?: string;
  external?: boolean;
};

const styles = {
  solid: "bg-ink text-paper hover:bg-ink-3",
  light: "bg-paper text-ink hover:bg-white",
  outline: "border border-current hover:bg-ink hover:text-paper hover:border-ink",
  "outline-light": "border border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  ghost: "hover:bg-ink/5",
};

export function Button({ href, children, variant = "solid", className = "", external }: Props) {
  const cls = `group inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-500 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
    </>
  );
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return <ArrowRightIcon aria-hidden className={`size-4 shrink-0 ${className}`} />;
}
