import { Img } from "@/components/media/Img";
import { headingId, type Block } from "@/content/blog";
import { media } from "@/lib/media";
import { Inline } from "./Inline";

/** Article body: typographic rhythm for long-form reading (Roboto, ~68ch measure). */
export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="max-w-[68ch] text-[1.075rem] leading-[1.8] text-ink/80">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="mt-6 first:mt-0">
                <Inline text={b.text} />
              </p>
            );
          case "h2":
            return (
              <h2 key={i} id={headingId(b.text)} className="display mt-16 scroll-mt-28 text-[2.1rem] leading-[1.1] text-ink lg:text-[2.6rem]">
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-10 text-lg font-semibold text-ink">
                {b.text}
              </h3>
            );
          case "ul":
          case "ol": {
            const List = b.type;
            return (
              <List key={i} className={`mt-6 space-y-3 pl-6 marker:text-accent ${b.type === "ul" ? "list-disc" : "list-decimal marker:font-semibold"}`}>
                {b.items.map((it, j) => (
                  <li key={j} className="pl-1">
                    <Inline text={it} />
                  </li>
                ))}
              </List>
            );
          }
          case "table":
            return (
              <figure key={i} className="mt-8 overflow-x-auto">
                <table className="w-full min-w-[28rem] border-collapse text-left text-[0.95rem]">
                  <thead>
                    <tr className="border-b-2 border-ink">
                      {b.head.map((h) => (
                        <th key={h} scope="col" className="py-3 pr-4 font-semibold text-ink">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-b border-ink/12 last:border-ink/30">
                        {r.map((c, k) => (
                          <td key={k} className={`py-3 pr-4 align-top ${k === 0 ? "font-medium text-ink" : ""}`}>
                            <Inline text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {b.caption && <figcaption className="mt-3 text-sm text-muted">{b.caption}</figcaption>}
              </figure>
            );
          case "note":
            return (
              <aside key={i} className="mt-10 rounded-2xl border border-ink/12 bg-paper-2 p-6 text-[1rem] leading-relaxed text-ink">
                <Inline text={b.text} />
              </aside>
            );
          case "image": {
            const item = media(b.key);
            return (
              <figure key={i} className="mt-10">
                <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
                  <Img item={item} alt={b.alt} sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
                </div>
                {b.caption && <figcaption className="mt-3 text-sm text-muted">{b.caption}</figcaption>}
              </figure>
            );
          }
        }
      })}
    </div>
  );
}
