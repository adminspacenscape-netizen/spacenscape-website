export type Offering = { title: string; body: string };
export type Fact = { value: string; label: string };

export type Service = {
  slug: "architecture" | "construction" | "interior-design";
  index: string;
  name: string;
  /** Card copy */
  summary: string;
  h1: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  body: string[];
  facts: Fact[];
  offerings: Offering[];
  /** Portfolio category slugs shown on the page */
  categories: string[];
  /** Hero image key: [category, number] */
  hero: [string, number];
  /** Supporting images: [category, number] */
  strip: [string, number][];
  /** FAQ ids relevant to this service */
  faqs: string[];
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "architecture",
    index: "01",
    name: "Architecture",
    summary: "Floor plans, 3D elevations, structural design and the drawings you need for approvals.",
    eyebrow: "Architects in Bengaluru",
    h1: "Architecture that is planned to be lived in",
    metaTitle: "Architects in Bangalore | Floor Plans, 3D Elevation & Structural Design",
    metaDescription:
      "Space N Scape Architects, Bengaluru: residential floor plans, 3D elevations, structural design, working drawings and BOQ. Vaastu-compliant homes, villas and apartments.",
    lede:
      "A home starts as a plan on paper, but it has to stand up, stay cool, let in light, respect Vaastu and fit a budget. Our architects design for all of it at once.",
    body: [
      "We design independent houses, duplexes, villas and apartment buildings, along with commercial and institutional projects. Every design is drawn to be built: we work alongside our own construction team, so what we draw is what can be delivered on site, at the price we quoted.",
      "You see your home in 3D before you commit. Floor plans, elevations and walkthroughs are revised with you until every room feels right, then turned into structural drawings, working drawings and a bill of quantities that a contractor (ours or yours) can price and build from.",
    ],
    facts: [
      { value: "3%", label: "of project cost for design & consultation" },
      { value: "360°", label: "3D elevation views before you build" },
      { value: "Vaastu", label: "compliant planning on request" },
    ],
    offerings: [
      { title: "Floor plans & space planning", body: "Room-by-room layouts for your plot, family and budget: circulation, ventilation, natural light and furniture all planned together." },
      { title: "3D elevation & walkthroughs", body: "Photo-real 3D views of the exterior and interiors, so you can choose materials and colours with confidence before construction starts." },
      { title: "Structural design", body: "Foundation, column, beam and slab design by structural engineers, with framing details sized for your soil and number of floors." },
      { title: "Working & civil drawings", body: "Complete drawing sets for building plan approval and for the site team: centre lines, sections, electrical, plumbing and joinery details." },
      { title: "BOQ & specifications", body: "A clear bill of quantities with material specifications, so every quote is like for like and there are no surprises mid-build." },
      { title: "Master planning", body: "Layouts for multi-unit residences, apartment blocks and larger sites, including parking, setbacks and services." },
    ],
    categories: ["elevations"],
    hero: ["elevations", 3],
    strip: [["elevations", 66], ["elevations", 59], ["elevations", 34], ["elevations", 70], ["elevations", 47]],
    faqs: ["design-cost", "duplex-timeline", "vaastu", "design-only"],
    keywords: [
      "architects in bangalore",
      "residential architects in bangalore",
      "house design bangalore",
      "house plan bangalore",
      "30x40 house plan",
      "30x40 house design",
      "3d elevation design bangalore",
      "front elevation design",
      "structural design bangalore",
      "vaastu house plan",
      "building plan approval bangalore",
      "architect fees in bangalore",
    ],
  },
  {
    slug: "construction",
    index: "02",
    name: "Construction",
    summary: "Turnkey house construction with a site engineer on your project every working day.",
    eyebrow: "House construction in Bengaluru",
    h1: "House construction, supervised every single day",
    metaTitle: "House Construction Company in Bangalore | Turnkey Builders from ₹1,950/sq.ft",
    metaDescription:
      "Turnkey house construction in Bengaluru from ₹1,950/sq.ft with a 5-year structural warranty. Daily site supervision, quality checks and transparent billing by Space N Scape.",
    lede:
      "Most construction problems are small mistakes that nobody caught in time. We keep an experienced team on your site and check every stage before the next one begins.",
    body: [
      "We build independent houses and duplexes from excavation to handover: earthwork, footings, columns, RCC slabs, reinforcement and formwork, masonry, plastering, waterproofing, electrical and plumbing, flooring and painting. Because our architects and interior designers sit in the same office, there are no gaps between what was designed and what gets built.",
      "A dedicated project manager owns your schedule, labour, materials and billing. You get regular progress updates with photos, every stage is checked against the approved drawings and building regulations, and all documents and certificates are handed over at the end.",
    ],
    facts: [
      { value: "₹1,950", label: "per sq.ft, starting cost for design & build" },
      { value: "8–10", label: "months for a 30×40 duplex, design to handover" },
      { value: "5 yrs", label: "warranty on structural stability" },
    ],
    offerings: [
      { title: "Turnkey design & build", body: "One contract from soil test to keys: architecture, structure, construction and interiors delivered by one accountable team." },
      { title: "Daily site supervision", body: "An experienced site engineer on your project, keeping work on schedule and catching technical issues before they become costly." },
      { title: "Structural works", body: "Excavation, footings, column cages, plinth beams, RCC slabs, reinforcement and formwork, all checked before every pour." },
      { title: "Quality control", body: "Stage-wise inspections of materials and workmanship against the drawings, specifications and building regulations." },
      { title: "Project management", body: "One point of contact for scheduling, labour, materials and billing, with transparent stage-wise payments." },
      { title: "Renovation & extensions", body: "Civil renovation, additional floors and full-house makeovers, combined with new interiors where you need them." },
    ],
    categories: ["construction", "elevations"],
    hero: ["construction", 13],
    strip: [["construction", 3], ["construction", 12], ["construction", 27], ["construction", 18], ["construction", 33]],
    faqs: ["design-cost", "duplex-timeline", "warranty", "design-only"],
    keywords: [
      "house construction company in bangalore",
      "construction company in bangalore",
      "turnkey construction bangalore",
      "turnkey house construction",
      "home builders bangalore",
      "residential builders bangalore",
      "construction cost per sq ft bangalore",
      "house construction cost in bangalore",
      "g+2 house construction cost",
      "civil contractors in bangalore",
      "duplex house construction bangalore",
    ],
  },
  {
    slug: "interior-design",
    index: "03",
    name: "Interior Design",
    summary: "Turnkey interiors for apartments, villas, offices and restaurants, with modular kitchens and wardrobes.",
    eyebrow: "Interior designers in Bengaluru",
    h1: "Interiors that are as practical as they are beautiful",
    metaTitle: "Interior Designers in Bangalore | 2BHK from ₹3.99 L, Modular Kitchens",
    metaDescription:
      "Turnkey home interiors in Bengaluru: 2BHK from ₹3.99 lakh, 3BHK from ₹4.99 lakh, delivered in 6–10 weeks with a 5-year warranty. Modular kitchens, wardrobes, TV units and more.",
    lede:
      "From a single room to a whole villa, we design interiors around the way you live, then build them with our own team, on a fixed timeline.",
    body: [
      "We design and execute interiors for apartments, villas and independent houses, as well as offices, retail, restaurants, cafés and lounges. Every project starts with a mood board and your requirements, moves through 3D designs and material samples you approve, and ends with a clean handover.",
      "Our turnkey packages cover the modular kitchen, wardrobes and lofts, TV unit, pooja and crockery units, shoe rack, false ceilings, lighting, painting and soft furnishings. Prefer to use your own contractor? Choose our design-only service and we will oversee the execution.",
    ],
    facts: [
      { value: "₹3.99 L", label: "2BHK interiors, starting price" },
      { value: "6–8 wks", label: "typical 2BHK delivery" },
      { value: "5 yrs", label: "warranty against material defects" },
    ],
    offerings: [
      { title: "Complete home interiors", body: "Turnkey interiors for 2BHK and 3BHK flats, villas and bungalows, from concept and 3D design to installation." },
      { title: "Modular kitchens", body: "L-shaped, parallel and island kitchens with tall units, lofts and utility areas, built for Indian cooking." },
      { title: "Wardrobes & storage", body: "Sliding and hinged wardrobes, lofts, dressers and shoe racks, drawn to your space and the way you store things." },
      { title: "Living, pooja & dining", body: "TV walls, pooja units, crockery units, wall panelling, false ceilings and lighting that tie the home together." },
      { title: "Commercial & hospitality", body: "Offices, retail stores, theme restaurants, cafés, lounges and bars that carry your brand into every detail." },
      { title: "Design-only service", body: "Detailed designs and drawings for your own contractor and materials, with our team overseeing execution." },
    ],
    categories: ["living-room", "bedroom", "kitchen", "dining", "kids-room"],
    hero: ["living-room", 1],
    strip: [["living-room", 32], ["bedroom", 22], ["kitchen", 14], ["dining", 10], ["living-room", 35]],
    faqs: ["interior-cost", "2bhk-timeline", "3bhk-timeline", "warranty", "design-only"],
    keywords: [
      "interior designers in bangalore",
      "interior designers in bengaluru",
      "home interior designers bangalore",
      "home interiors bangalore",
      "2bhk interior cost bangalore",
      "3bhk interior cost bangalore",
      "modular kitchen bangalore",
      "wardrobe design bangalore",
      "false ceiling design",
      "turnkey interiors bangalore",
      "villa interior design bangalore",
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
