export const process = [
  { title: "Free consultation & estimate", body: "We visit or meet you, understand the plot or flat, your family and your budget, and share a tentative estimate." },
  { title: "Requirements & mood board", body: "We capture every requirement and specification, then build a mood board that sets the style, palette and materials." },
  { title: "Design & sample approvals", body: "Floor plans, 3D views and material samples are refined with you until every room is signed off." },
  { title: "Costing & agreement", body: "A detailed, itemised cost and a clear agreement with stage-wise payments. No hidden extras." },
  { title: "Build, supervise, check", body: "Our team builds with daily supervision and stage-wise quality checks, sharing progress with you throughout." },
  { title: "Completion & handover", body: "Final inspection, snag fixing and a clean handover with warranties, documents and care instructions." },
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

export type Testimonial = { name: string; quote: string; project: string };

/** From the client's published Google reviews; lightly copy-edited for spelling. */
export const testimonials: Testimonial[] = [
  { name: "Sonu Patel", project: "G+3 home, 30×40 site", quote: "We did our full home construction and interiors with Space N Scape. Special thanks for their dedication throughout the project. They put in a lot of hard work and smart work." },
  { name: "Ganesha B", project: "Design & build, 14 months", quote: "Happy to get my home's architecture, interior design and build from Space N Scape. It was a 14-month journey and we are really happy with their designs, solutions and passion for the work." },
  { name: "Meghana Kher", project: "Apartment interiors", quote: "The team was always on top of pending work and arranged material-selection visits around my schedule. They accommodated a bathroom makeover I added in the last phase, and were available for support after handover." },
  { name: "Arun Kumar KP", project: "House construction with interiors", quote: "We chose them for their commitment and designs. Our house was ready in 12 months, with interiors. Very happy with their service. We will surely recommend them to friends and family." },
  { name: "Harsha Vardhan", project: "Home interiors, 45 days", quote: "Prashanth explained everything in detail and came up with new ideas to improve the design. His designer gave us detailed sketches of how the house would look. They finished within 45 days, as promised." },
  { name: "Gayathri Rao", project: "Villa interiors, Mantri Courtyard", quote: "We reached Space N Scape through a reference. From our first interaction until now, we have found them very transparent about design, materials and specifications." },
  { name: "Rajesh Hegde", project: "Renovation, 5 months", quote: "They completed the major civil renovation and added interiors in five months. Worth going with them: they are professionals and the price is competitive with market rates." },
  { name: "Archana Bhat", project: "3BHK flat interiors", quote: "They did impressive work on our 3BHK flat interiors, were very professional and completed the work within the timeline. We highly recommend them." },
  { name: "Shashidhar Sheshgiri", project: "New flat interiors", quote: "The interiors were done as per the committed timelines. They accommodated design iterations, were always available for queries, and handled everything with patience and teamwork." },
  { name: "Pushpalatha B", project: "Home interiors", quote: "After researching and visiting multiple interior designers, I chose Space N Scape. Mr. Prashanth is professional, creative, well organised, reliable and sticks to his commitments." },
  { name: "Asha M", project: "New house, Kengeri", quote: "We recently completed our housewarming in Kengeri. The team briefed us on the process and shared tentative costing. Their rates are very much in line with the market." },
  { name: "Mithun Bharadwaj", project: "Home project", quote: "We are very glad that the work was completed on time. The work was constantly monitored. Happy with the service rendered." },
];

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
