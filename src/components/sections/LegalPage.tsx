import { Breadcrumbs } from "@/components/sections/Shared";
import { TableOfContents } from "@/components/sections/TableOfContents";
import { Prose } from "@/components/blog/Prose";
import { formatDate, headingId, type Block } from "@/content/blog";
import { LEGAL_EFFECTIVE } from "@/content/legal";

/** Shared layout for the privacy policy and terms: long-form text with a contents list. */
export function LegalPage({ title, path, blocks }: { title: string; path: string; blocks: Block[] }) {
  const toc = blocks.filter((b) => b.type === "h2").map((b) => ({ id: headingId(b.text), label: b.text }));
  return (
    <>
      <section className="wrap pt-36 pb-12 lg:pt-48 lg:pb-16">
        <Breadcrumbs items={[{ name: title, path }]} />
        <h1 className="display display-lg">{title}</h1>
        <p className="mt-6 text-sm text-muted">
          Last updated <time dateTime={LEGAL_EFFECTIVE}>{formatDate(LEGAL_EFFECTIVE)}</time>
        </p>
      </section>
      <div className="wrap grid gap-14 border-t border-ink/12 py-16 lg:grid-cols-12 lg:py-20">
        {/* contents list on large screens only; on phones it pushed the text a full screen down */}
        <aside className="hidden lg:col-span-3 lg:block">
          <TableOfContents items={toc} />
        </aside>
        <div className="lg:col-span-8 lg:col-start-5">
          <Prose blocks={blocks} />
        </div>
      </div>
    </>
  );
}
