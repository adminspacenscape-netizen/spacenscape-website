import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** Renders the two inline marks used in post text: **bold** and [link text](/path). */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index} className="font-semibold text-ink">{m[1]}</strong>);
    else {
      const href = m[3];
      const cls = "font-medium text-ink underline decoration-accent/60 decoration-1 underline-offset-4 transition-colors hover:decoration-accent";
      out.push(
        href.startsWith("/") ? (
          <Link key={m.index} href={href} className={cls}>{m[2]}</Link>
        ) : (
          <a key={m.index} href={href} target="_blank" rel="noopener" className={cls}>{m[2]}</a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}
