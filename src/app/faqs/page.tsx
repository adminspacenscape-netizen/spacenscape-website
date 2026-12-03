import { Animate } from "@/components/motion/Animate";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs, FaqList, PricingCards } from "@/components/sections/Shared";
import { CostEstimator } from "@/components/forms/CostEstimator";
import { faqs } from "@/content/faqs";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Construction & Interior Cost in Bangalore: Pricing, Timelines & FAQs",
  description:
    "What does it cost to build or furnish a home in Bengaluru? Design & build from ₹1,950/sq.ft, 2BHK interiors from ₹3.99 lakh, timelines and warranties, answered by Space N Scape.",
  path: "/faqs",
  og: "faqs",
  keywords: ["construction cost per sq ft bangalore", "2bhk interior cost bangalore", "3bhk interior cost", "house construction timeline"],
});

export default function FaqsPage() {
  return (
    <Animate>
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="wrap pt-28 pb-12 lg:pt-48 lg:pb-24">
        <Breadcrumbs items={[{ name: "Pricing & FAQs", path: "/faqs" }]} />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h1 className="display display-lg lg:col-span-8">
            <span className="rise-line">
              <span>Pricing, timelines &amp; FAQs</span>
            </span>
          </h1>
          <p className="lede fade-late text-muted lg:col-span-4">
            Straight answers to what everyone asks first: how much, how long, and what happens if something goes wrong.
          </p>
        </div>
        <div className="mt-16">
          <PricingCards />
        </div>
      </section>

      <section aria-labelledby="estimator-title" className="bg-ink py-16 text-paper lg:py-36">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-paper/60" data-reveal>
              Estimate
            </p>
            <h2 id="estimator-title" className="display display-md mt-5" data-split>
              A quick ballpark for your project.
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-paper/60" data-reveal>
              Based on our published starting rates. Your actual estimate depends on the design, materials and site, and is
              itemised after a free consultation.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6" data-reveal>
            <CostEstimator />
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="wrap grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-36">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="display display-md" data-split>
            Frequently asked questions
          </h2>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={faqs} />
        </div>
      </section>
    </Animate>
  );
}
