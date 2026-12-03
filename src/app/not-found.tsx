import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { categories } from "@/content/categories";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pt-36 pb-24">
      <p className="eyebrow text-muted">Error 404</p>
      <h1 className="display display-xl mt-6">This room doesn&apos;t exist.</h1>
      <p className="lede mt-8 max-w-xl text-muted">The page may have moved when we rebuilt our website. Try one of these instead:</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Home</Button>
        <Button href="/projects" variant="outline">
          Our work
        </Button>
        <Button href="/contact" variant="outline">
          Contact
        </Button>
      </div>
      <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/projects/${c.slug}`} className="link-u">
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
