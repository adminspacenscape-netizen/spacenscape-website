export const process = [
  { title: "Free consultation & estimate", body: "We visit or meet you, understand the plot or flat, your family and your budget, and share a tentative estimate." },
  { title: "Requirements & mood board", body: "We capture every requirement and specification, then build a mood board that sets the style, palette and materials." },
  { title: "Design & sample approvals", body: "Floor plans, 3D views and material samples are refined with you until every room is signed off." },
  { title: "Costing & agreement", body: "A detailed, itemised cost and a clear agreement with stage-wise payments. No hidden extras." },
  { title: "Build, supervise, check", body: "Our team builds with daily supervision and stage-wise quality checks, sharing progress with you throughout." },
  { title: "Completion & handover", body: "Final inspection, snag fixing and a clean handover with warranties, documents and care instructions." },
];

/** Homepage "How it works": the six-step `process` condensed to four, written to lower the commitment. */
export const homeProcess = [
  { title: "Free consultation", body: "Tell us about your plot or flat, your family and your budget. No cost, no obligation." },
  { title: "See your design", body: "3D plans and an itemised estimate, revised with you until every room is right." },
  { title: "We build, you watch", body: "Daily site supervision, photo updates and stage-wise payments. No surprises." },
  { title: "Move in", body: "Final checks, snag fixing and a clean handover with a 5-year warranty." },
];

/** Homepage proof figures. Only verified numbers are live. */
export const proofStats = [
  { value: "2014", label: "Building homes since" },
  { value: "18+ yrs", label: "Founder's experience" },
  { value: "5 yrs", label: "Warranty on every home" },
  { value: "3-in-1", label: "Architecture, build & interiors" },
  // TODO(client): add once confirmed, then drop one of the above to keep four:
  // { value: "4.9★", label: "Google rating" },
  // { value: "250+", label: "Homes delivered" },
];

/** Material brands we build with, shown as a logo row under the proof stats. The row is hidden while empty.
 *  TODO(client): confirm the brands and add their logos to media-src/_brand/, e.g. { name: "Hettich", logo: "_brand/hettich" }. */
export const brands: { name: string; logo: string }[] = [];

export type HomeFeature = { title: string; benefit: string; img?: [string, number]; alt?: string };

/** Homepage "Solution": feature → benefit, each with a supporting image (or, for pricing, a figure tile). */
export const homeFeatures: HomeFeature[] = [
  { title: "One contract, one team", benefit: "No juggling three vendors. One person to call, one person accountable.", img: ["construction", 18], alt: "Multi-storey home under construction with scaffolding" },
  { title: "See it in 3D first", benefit: "Walk through every room and the exterior before a single brick is laid.", img: ["elevations", 66], alt: "3D elevation render of a modern duplex at dusk" },
  { title: "Daily site supervision", benefit: "Mistakes are caught on the day, not after the plaster is up.", img: ["construction", 13], alt: "Slab reinforcement laid and checked before the concrete pour" },
  { title: "Itemised, upfront pricing", benefit: "Know the full cost before you sign. Stage-wise payments, no hidden extras." },
  { title: "Committed timelines", benefit: "2BHK interiors in 6–8 weeks, 3BHK in 8–10, and a duplex in 8–10 months.", img: ["living-room", 32], alt: "Finished living room with a panelled TV wall and false ceiling" },
  { title: "5-year warranty", benefit: "Structural stability and interior materials covered for five years after handover.", img: ["elevations", 56], alt: "Contemporary home elevation lit up at night" },
  { title: "Vaastu-ready planning", benefit: "Light, ventilation and Vaastu planned into the very first layout.", img: ["dining", 10], alt: "Dining area with a quilted feature wall and a carved pooja panel" },
  { title: "Design-only, if you prefer", benefit: "Have your own contractor? Get complete drawings, with our team overseeing execution.", img: ["elevations", 70], alt: "3D elevation of a corner house with stone-clad balconies" },
];

export const pillars = [
  { title: "One roof, concept to keys", body: "Architecture, construction and interiors under one team, including custom furniture, soft furnishings and landscaping." },
  { title: "Quality is a commitment", body: "Premium materials from trusted brands, skilled artisans, and stage-wise checks on every detail." },
  { title: "Built on trust", body: "Transparent costing, honest timelines, and you are involved at every stage, from first meeting to final installation." },
];

export const principles = [
  "Air quality & cross-ventilation",
  "Natural light & heat control",
  "Vaastu-compliant planning",
  "Acoustics & privacy",
  "Cost control from day one",
  "Electrical & plumbing done to code",
];

export const founder = {
  name: "Prashanth Rao",
  role: "Founder & CEO",
  quote:
    "Architecture is more than creating visually striking buildings on paper. What matters is executing projects that are functional, safe, sustainable and enduring.",
  bio: "With over 18 years of experience across residential, commercial and institutional projects, Prashanth founded Space N Scape in 2014 to bring design and execution under one roof. His work spans several South Indian states, with a focus on quality, sustainability and lasting client relationships.",
};

import { googleReviewsConfig, type GoogleReview } from "@/config";

export type Testimonial = GoogleReview;

/** From the client's published Google reviews; configured in src/config.ts. */
export const testimonials: Testimonial[] = googleReviewsConfig.reviews;

export type Reel = { slug: string; title: string; tag: string };

/** Encoded by scripts/encode-reels.sh into /public/reels/<slug>.{webm,mp4,webp} */
export const reels: Reel[] = [
  { slug: "elevation-showreel", title: "Elevation showreel", tag: "Architecture" },
  { slug: "construction-in-progress", title: "Construction in progress", tag: "On site" },
  { slug: "apartment-interior-site-to-finish", title: "Apartment interiors, site to finish", tag: "Execution" },
  { slug: "living-room-handover", title: "A living room, handed over", tag: "Interiors" },
  { slug: "bedroom-designs", title: "Bedroom designs", tag: "Interiors" },
  { slug: "kids-room-for-two", title: "A kids' room for two", tag: "Interiors" },
  { slug: "girls-bedroom-concept", title: "Girls' bedroom concept", tag: "Interiors" },
];
