/**
 * Blog posts. Each one targets a search phrase Bengaluru homeowners actually use, and links
 * into the matching service and gallery pages.
 *
 * Prices, timelines and warranties come from the client's published figures (see faqs.ts).
 * Everything else is general, well-established building and interiors guidance.
 *
 * Inline formatting inside strings: **bold** and [link text](/path).
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "note"; text: string }
  | { type: "image"; key: string; alt: string; caption?: string };

export type Post = {
  slug: string;
  title: string;
  /** <title> tag, if it should differ from the headline */
  metaTitle?: string;
  description: string;
  excerpt: string;
  category: "Construction" | "Interiors" | "Architecture";
  keywords: string[];
  /** ISO dates (yyyy-mm-dd) */
  published: string;
  updated: string;
  cover: string;
  coverAlt: string;
  body: Block[];
  faqs?: { q: string; a: string }[];
  /** where the reader should go next */
  cta: { label: string; href: string };
};

export const posts: Post[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "house-construction-cost-bangalore",
    title: "House construction cost in Bangalore: a per sq.ft guide for 2026",
    metaTitle: "House Construction Cost in Bangalore (2026): Per Sq.ft Guide",
    description:
      "What does it cost to build a house in Bangalore in 2026? Per sq.ft rates, a worked example for a 30×40 duplex, what changes the price and how to compare builder quotes.",
    excerpt:
      "Per sq.ft rates, a worked example for a 30×40 duplex, the factors that move the number, and how to compare two builders' quotes line by line.",
    category: "Construction",
    keywords: ["house construction cost in bangalore", "construction cost per sq ft bangalore 2026", "30x40 house construction cost", "turnkey construction bangalore"],
    published: "2026-11-12",
    updated: "2026-12-01",
    cover: "construction/house-construction-site-bangalore-13",
    coverAlt: "Site engineer reviewing drawings on a house under construction in Bengaluru",
    cta: { label: "Get an itemised estimate for your plot", href: "/contact" },
    body: [
      { type: "p", text: "The first question almost every homeowner asks us is the simplest one: **how much will it cost to build?** The honest answer is a range, because two houses of the same size can differ a lot in structure, finishes and site conditions. But the range is predictable, and once you understand what drives it, you can read any builder's quote with confidence." },
      { type: "h2", text: "The headline number: cost per square foot" },
      { type: "p", text: "Builders in Bengaluru usually quote turnkey construction as a rate per square foot of **built-up area** (the total covered floor area across all floors, including walls), not the site area. At Space N Scape, design-and-build starts from **₹1,950 per sq.ft**, with architectural design and consultation charged separately at **3% of the project cost**." },
      { type: "p", text: "A starting rate assumes a standard specification. The final rate rises with the choices you make, which is why a good builder always follows the per sq.ft figure with an itemised estimate." },
      { type: "h2", text: "A worked example: a duplex on a 30×40 site" },
      { type: "p", text: "A 30×40 site (1,200 sq.ft) is the most common plot size in Bengaluru layouts. A ground-plus-one duplex on it typically has around 2,400 sq.ft of built-up area, depending on setbacks and the design. At the starting rate:" },
      {
        type: "table",
        head: ["Item", "Calculation", "Amount"],
        rows: [
          ["Construction", "2,400 sq.ft × ₹1,950", "₹46.80 lakh"],
          ["Design & consultation", "3% of ₹46.80 lakh", "₹1.40 lakh"],
          ["Indicative total", "", "₹48.20 lakh"],
        ],
        caption: "Illustrative only, at the starting specification. Your figure depends on the design, soil and finishes.",
      },
      { type: "p", text: "You can run the same calculation for your own plot with the [cost estimator](/faqs) on our pricing page." },
      { type: "h2", text: "What makes the number go up or down" },
      { type: "h3", text: "1. Soil and foundation" },
      { type: "p", text: "The foundation is designed for the soil on your site. Firm soil allows simpler isolated footings; weak or filled soil may need deeper or combined footings, which use more concrete and steel. This is why a soil test before design is worth every rupee." },
      { type: "h3", text: "2. Number of floors and structural spans" },
      { type: "p", text: "Each extra floor adds load that the columns and footings below must carry. Large open spaces without columns, cantilevered balconies and double-height living rooms need deeper beams and more steel." },
      { type: "h3", text: "3. Finishes" },
      { type: "p", text: "Flooring, windows, doors, sanitaryware, electrical fittings and paint are where specifications vary the most. Moving from vitrified tiles to granite or marble, or from standard UPVC windows to large sliding systems, changes the per sq.ft figure noticeably." },
      { type: "h3", text: "4. Elevation" },
      { type: "p", text: "A plain façade is the most economical. Cladding, louvres, deep projections and feature lighting add cost, though a well-planned [3D elevation](/projects/elevations) can look striking without being expensive." },
      { type: "h3", text: "5. Site access and logistics" },
      { type: "p", text: "Narrow roads, restricted delivery hours or a site with no space to store materials all add labour and handling time." },
      { type: "h2", text: "Questions to ask about any quote" },
      { type: "p", text: "Two quotes with the same per sq.ft rate can describe very different houses. Before you compare numbers, make sure you are comparing the same scope:" },
      {
        type: "ul",
        items: [
          "**Is there an itemised bill of quantities?** A single lump sum makes it impossible to see what you are paying for.",
          "**Which brands and grades are specified?** Cement grade, steel grade and make, electrical wire, plumbing pipes, tiles and sanitaryware should be named.",
          "**What is outside the rate?** Ask specifically about the compound wall, sump and overhead tank, borewell, plan approval fees, electricity and water connections, and interiors.",
          "**How are payments staged?** Payments should follow completed stages (foundation, each slab, masonry, finishing), not dates.",
          "**What does the warranty cover, and for how long?** Our construction carries a 5-year warranty on structural stability, plus the manufacturers' warranties on materials.",
        ],
      },
      { type: "h2", text: "How long it takes" },
      { type: "p", text: "For a duplex on a 30×40 site, plan on around **8 to 10 months from design to handover**, depending on the scope, approvals and design. The design stage itself usually takes a few weeks, and getting it right is the best way to avoid changes, and extra cost, once work starts on site." },
      { type: "note", text: "Planning to build? Book a free consultation and we will visit your site, discuss your brief and share an itemised estimate." },
    ],
    faqs: [
      { q: "What is the construction cost per sq.ft in Bangalore in 2026?", a: "Space N Scape's design-and-build starts from ₹1,950 per sq.ft of built-up area at the standard specification, with design and consultation at 3% of the project cost. The final rate depends on the soil, structure, number of floors and finishes." },
      { q: "How much does it cost to build a house on a 30×40 site?", a: "A ground-plus-one duplex of about 2,400 sq.ft built-up area works out to roughly ₹48 lakh at the starting specification, including the 3% design fee. Higher finishes or a more complex structure increase this." },
      { q: "How long does it take to build a duplex in Bangalore?", a: "Around 8 to 10 months from design to handover for a 30×40 duplex, depending on scope, approvals and design." },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "2bhk-3bhk-interior-design-cost-bangalore",
    title: "2BHK and 3BHK interior design cost in Bangalore: what's included and what changes the price",
    metaTitle: "2BHK & 3BHK Interior Design Cost in Bangalore (2026)",
    description:
      "How much do 2BHK and 3BHK interiors cost in Bangalore? Package prices, what a base package includes, how materials change the cost, timelines and tips to stay on budget.",
    excerpt: "Package prices, what a base package actually includes, how material choices move the number, and how long the work takes.",
    category: "Interiors",
    keywords: ["2bhk interior design cost bangalore", "3bhk interior cost bangalore", "home interior packages bangalore", "interior designers in bangalore"],
    published: "2026-11-18",
    updated: "2026-12-01",
    cover: "living-room/living-room-interior-bangalore-01",
    coverAlt: "Finished living room interior with TV unit and false ceiling in a Bengaluru apartment",
    cta: { label: "Plan your home interiors with us", href: "/services/interior-design" },
    body: [
      { type: "p", text: "Interior quotes in Bengaluru can range so widely that it is hard to know what a fair price looks like. The difference almost always comes down to three things: **what is included**, **which materials are used**, and **how much is custom-made**. Here is how to make sense of it." },
      { type: "h2", text: "Starting prices" },
      {
        type: "table",
        head: ["Home", "Starting price", "Typical timeline"],
        rows: [
          ["2BHK", "₹3.99 lakh", "6–8 weeks"],
          ["3BHK", "₹4.99 lakh", "8–10 weeks"],
        ],
        caption: "Space N Scape interior packages. Timelines run from design sign-off.",
      },
      { type: "h2", text: "What a base package includes" },
      { type: "p", text: "A base package covers the essential built-in furniture that makes a new flat livable:" },
      {
        type: "ul",
        items: [
          "A **TV unit** for the living room",
          "A **modular kitchen** with base units, wall units and an upper loft",
          "**Wardrobes with lofts** in the bedrooms",
          "A **pooja or crockery unit**",
          "A **shoe rack** at the entrance",
        ],
      },
      { type: "p", text: "Anything beyond this, such as false ceilings, feature walls, study units, loose furniture, curtains and décor, is added to the scope room by room." },
      { type: "h2", text: "What changes the price" },
      { type: "h3", text: "Board material" },
      { type: "p", text: "The board is the body of every cabinet. In kitchens and bathrooms, where there is moisture, **boiling-water-proof (BWP) plywood** is the safest choice. In dry areas like wardrobes, moisture-resistant plywood or high-density boards are common and cost less. Ask your designer which board is used where." },
      { type: "h3", text: "Shutter finish" },
      { type: "p", text: "Laminate is durable and economical. Acrylic and PU paint give a high-gloss or seamless look at a higher price. Veneer gives real wood grain and needs a little more care." },
      { type: "h3", text: "Hardware" },
      { type: "p", text: "Hinges, drawer channels and lift-up mechanisms are small items that decide how a kitchen feels after five years. Soft-close hardware from a reputable brand costs more upfront and saves repairs later." },
      { type: "h3", text: "Ceilings and lighting" },
      { type: "p", text: "A gypsum false ceiling with cove lighting transforms a living room, but it is one of the larger line items. Many homeowners do it in the living and dining areas only." },
      { type: "h2", text: "How to stay on budget" },
      {
        type: "ol",
        items: [
          "**Decide the must-haves first.** Kitchen and wardrobes are used every day; feature walls can wait.",
          "**Spend on what you touch.** Hardware, countertops and shutters take the wear; carcass boards inside dry wardrobes can be simpler.",
          "**Approve 3D views before production.** Changes after manufacturing starts are the most expensive kind.",
          "**Ask for an itemised quote.** Compare the board, finish and hardware specified, not just the total.",
        ],
      },
      { type: "h2", text: "Warranty" },
      { type: "p", text: "Our interiors carry a **5-year warranty against raw-material manufacturing defects**. Whoever you work with, get the warranty terms in writing before you sign." },
      { type: "note", text: "See finished [living rooms](/projects/living-room), [bedrooms](/projects/bedroom) and [modular kitchens](/projects/kitchen) from our recent projects." },
    ],
    faqs: [
      { q: "How much do 2BHK interiors cost in Bangalore?", a: "Space N Scape's 2BHK interior packages start from ₹3.99 lakh, covering a TV unit, modular kitchen, wardrobes with lofts, a pooja or crockery unit and a shoe rack. The final cost depends on materials, finishes and scope." },
      { q: "How much do 3BHK interiors cost in Bangalore?", a: "3BHK packages start from ₹4.99 lakh. False ceilings, loose furniture, premium finishes and extra custom units are priced on top of the base package." },
      { q: "How long do home interiors take?", a: "Typically 6 to 8 weeks for a 2BHK and 8 to 10 weeks for a 3BHK, counted from design sign-off." },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "modular-kitchen-design-guide",
    title: "Modular kitchen design: layouts, materials and storage that work for Indian cooking",
    metaTitle: "Modular Kitchen Design Guide for Indian Homes | Layouts & Materials",
    description:
      "Plan a modular kitchen that suits Indian cooking: the right layout for your space, moisture-proof materials, countertops, chimney placement and storage ideas.",
    excerpt: "Choosing a layout for your space, materials that survive heat and moisture, and storage that keeps the counter clear.",
    category: "Interiors",
    keywords: ["modular kitchen design", "modular kitchen bangalore", "l shaped kitchen", "kitchen materials bwp plywood", "parallel kitchen design"],
    published: "2026-11-24",
    updated: "2026-11-24",
    cover: "kitchen/modular-kitchen-bangalore-14",
    coverAlt: "Modular kitchen with handleless shutters, quartz counter and pendant lights",
    cta: { label: "Browse our modular kitchens", href: "/projects/kitchen" },
    body: [
      { type: "p", text: "Indian cooking is hard on a kitchen. Tempering, deep frying and pressure cooking bring heat, oil and steam every day, and a design that looks beautiful in a catalogue can struggle within a year. A good modular kitchen starts with how you cook, then chooses a layout, materials and storage to match." },
      { type: "h2", text: "Choose the layout for your space" },
      {
        type: "table",
        head: ["Layout", "Best for", "Watch out for"],
        rows: [
          ["Straight (one wall)", "Small flats, studio apartments", "Limited counter space"],
          ["L-shaped", "Most 2BHK and 3BHK kitchens", "The corner: plan a carousel or magic corner unit"],
          ["Parallel (galley)", "Long, narrow kitchens", "Keep at least about 1 m walking space between counters"],
          ["U-shaped", "Larger kitchens with lots of storage", "Can feel enclosed without good lighting"],
          ["Island or peninsula", "Open kitchens in villas", "Needs space and a plan for the island's plumbing or power"],
        ],
      },
      { type: "p", text: "Whatever the layout, keep the **sink, hob and refrigerator** within easy reach of each other, the classic \"work triangle\", so you are not walking back and forth while cooking." },
      { type: "h2", text: "Materials that last" },
      { type: "h3", text: "Cabinet body" },
      { type: "p", text: "Below the sink and around the hob, moisture is constant. **BWP (boiling-water-proof) plywood** is the most reliable choice for these units. High-density boards can work for wall units away from water." },
      { type: "h3", text: "Shutters" },
      { type: "p", text: "Laminate is tough and easy to clean, which makes it the most practical everyday choice. Acrylic gives a glossy, mirror-like finish but shows fingerprints. PU paint gives a seamless matte or gloss look at a higher price." },
      { type: "h3", text: "Countertop" },
      { type: "p", text: "**Granite** is the traditional favourite: heat-resistant, hard-wearing and economical. **Quartz** offers consistent colour and low maintenance, but keep very hot vessels off it. Avoid soft or porous stones near the hob." },
      { type: "h2", text: "Storage that keeps the counter clear" },
      {
        type: "ul",
        items: [
          "**Deep drawers** under the hob for pots, pans and the pressure cooker, instead of shelves you have to kneel to reach",
          "A **tall unit** with pull-outs for groceries and dry storage",
          "A **cutlery and thali drawer** near the dining side",
          "A **bottle pull-out** beside the hob for oils and masalas",
          "**Upper lofts** for things you use a few times a year",
        ],
      },
      { type: "h2", text: "Chimney, lighting and plumbing" },
      { type: "p", text: "Place the chimney directly above the hob and plan the duct to the outside wall during design, not after the tiles are done. Add under-cabinet lighting so the counter is never in your own shadow, and plan electrical points for the mixer, microwave, water purifier and any built-in appliances before the walls are closed." },
      { type: "note", text: "Our kitchens are part of every interior package. See [finished modular kitchens](/projects/kitchen) or read about [interior costs](/blog/2bhk-3bhk-interior-design-cost-bangalore)." },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "house-elevation-design-ideas",
    title: "House elevation design: ideas for a façade that looks good and works in Bengaluru",
    metaTitle: "House Elevation Design Ideas for Bangalore Homes | 3D Elevations",
    description:
      "Front elevation ideas for independent houses and duplexes in Bangalore: styles, materials, shading for sun and rain, Vaastu entrances and why to see it in 3D first.",
    excerpt: "Styles and materials for independent houses and duplexes, designing for sun and rain, and why every façade should be seen in 3D first.",
    category: "Architecture",
    keywords: ["house elevation design", "front elevation designs for houses", "3d elevation bangalore", "duplex house elevation", "modern house elevation"],
    published: "2026-11-27",
    updated: "2026-11-27",
    cover: "elevations/house-elevation-design-bangalore-75",
    coverAlt: "Contemporary duplex front elevation with wood cladding and deep balconies",
    cta: { label: "See 85 elevation designs", href: "/projects/elevations" },
    body: [
      { type: "p", text: "The elevation is the first thing your neighbours see and the last thing you want to change once the house is built. A good façade is not just a style choice: it shades the rooms behind it, handles the monsoon, and ages well with little maintenance." },
      { type: "h2", text: "Popular elevation styles" },
      { type: "h3", text: "Contemporary box" },
      { type: "p", text: "Clean rectilinear volumes, flat parapets and large openings. It works well on narrow 30×40 and 30×50 plots because it makes the most of a single street-facing front." },
      { type: "h3", text: "Wood and stone cladding" },
      { type: "p", text: "Panels of wood-finish cladding, stone or exposed brick break up a plain façade and add warmth. Use them as accents on one or two volumes rather than everywhere." },
      { type: "h3", text: "Deep balconies and frames" },
      { type: "p", text: "Projecting frames around balconies and windows create strong shadows and depth. They also protect the openings from direct sun and rain." },
      { type: "h3", text: "Screens and jaalis" },
      { type: "p", text: "Perforated screens in metal, concrete or terracotta give privacy from the street while letting light and air through. They are especially useful on staircases and west-facing walls." },
      { type: "h2", text: "Design for the climate" },
      {
        type: "ul",
        items: [
          "**Shade the west.** Afternoon sun heats west-facing rooms; use deeper projections, fins or screens on that side.",
          "**Plan for the monsoon.** Chajjas (sunshades) over windows, sloped parapet copings and proper drip moulds keep rain off walls and stop streaking.",
          "**Choose low-maintenance finishes.** Exterior-grade paints, sealed stone and good-quality cladding keep the façade looking new for longer.",
        ],
      },
      { type: "h2", text: "Vaastu and the entrance" },
      { type: "p", text: "For many families, the position of the main door matters as much as the look. We plan the entrance, the staircase and the openings together with the floor plan, so the elevation follows a Vaastu-aligned layout instead of fighting it. Read our [Vaastu planning tips](/blog/vaastu-tips-for-home-design)." },
      { type: "h2", text: "Why you should see it in 3D first" },
      { type: "p", text: "A 3D elevation shows the house with real materials, colours, lighting and landscaping before a single brick is laid. It lets you compare options side by side, check how the façade looks in the evening, and fix proportions on screen instead of on site." },
      { type: "image", key: "elevations/house-elevation-design-bangalore-58", alt: "3D rendered elevation of a contemporary home at dusk with feature lighting", caption: "A 3D view lets you judge materials and lighting before construction." },
      { type: "note", text: "3D elevation design is part of our [architecture service](/services/architecture). Browse [85 elevations](/projects/elevations) we have designed for homes across Bengaluru." },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "house-construction-stages-checklist",
    title: "The stages of building a house, and what to check at each one",
    metaTitle: "House Construction Stages & Site Checklist for Homeowners",
    description:
      "A homeowner's guide to the stages of house construction in India, from soil test and footings to slabs, plastering and handover, with what to check on site at each stage.",
    excerpt: "From soil test and footings to slabs, services and handover: what happens at each stage and what to look for when you visit the site.",
    category: "Construction",
    keywords: ["house construction stages", "construction checklist for homeowners", "house construction process india", "site supervision"],
    published: "2026-11-30",
    updated: "2026-11-30",
    cover: "construction/house-construction-site-bangalore-03",
    coverAlt: "Steel reinforcement being tied for a slab on a residential site",
    cta: { label: "How our construction service works", href: "/services/construction" },
    body: [
      { type: "p", text: "You do not need to be an engineer to keep an eye on your own house. Knowing the sequence of work, and a few things to look for at each stage, helps you ask the right questions and spot problems while they are still cheap to fix." },
      { type: "h2", text: "1. Soil test and design" },
      { type: "p", text: "Before any drawings are final, a soil test tells the structural engineer how much load the ground can carry. The architectural plans, structural drawings and a bill of quantities follow, and plan approval is applied for." },
      { type: "p", text: "**Check:** that you have signed off the floor plans and elevation, and that the structural drawings are by a qualified engineer." },
      { type: "h2", text: "2. Excavation and footings" },
      { type: "p", text: "The site is marked out, excavated to the designed depth, and footings are cast with their reinforcement." },
      {
        type: "ul",
        items: [
          "Ask to see the marking checked against the drawings before digging starts. Mistakes here are expensive later.",
          "Reinforcement should sit on cover blocks, not directly on the soil, so concrete can surround the steel.",
        ],
      },
      { type: "h2", text: "3. Plinth and columns" },
      { type: "p", text: "Columns rise from the footings and the plinth beam ties them together at ground level. The plinth is filled, compacted and usually treated against termites." },
      { type: "p", text: "**Check:** that columns are plumb (vertical) and that their sizes match the structural drawings." },
      { type: "h2", text: "4. Slabs" },
      { type: "p", text: "Formwork (shuttering) is built, steel is tied, and the slab is cast. Each floor repeats this cycle." },
      {
        type: "ul",
        items: [
          "The engineer should inspect the steel before concrete is poured. Ask for photos if you cannot be there.",
          "Concrete needs **curing**, kept wet, for the period the engineer specifies, typically at least 7 days. Dry slabs in the first week are a warning sign.",
          "Shuttering should stay in place until the engineer allows it to be removed.",
        ],
      },
      { type: "h2", text: "5. Masonry" },
      { type: "p", text: "Walls go up in brick or block, with lintels over doors and windows." },
      { type: "p", text: "**Check:** walls are straight and in plumb, joints are filled, and openings are at the sizes your doors and windows need." },
      { type: "h2", text: "6. Electrical and plumbing" },
      { type: "p", text: "Conduits and pipes are laid in the walls and slabs before plastering. This is the last easy moment to move a switch, add a point or change a fixture position." },
      {
        type: "ul",
        items: [
          "Walk through every room with the electrical layout and confirm switch, socket and light positions.",
          "Plumbing lines should be **pressure-tested** before they are covered.",
          "Bathrooms, balconies and the terrace need **waterproofing** before tiling.",
        ],
      },
      { type: "h2", text: "7. Plastering, flooring and finishing" },
      { type: "p", text: "Plaster, flooring, tiling, doors and windows, painting and fixtures follow. This is the longest stretch, and the one where the house finally starts to look like home." },
      { type: "h2", text: "8. Handover" },
      { type: "p", text: "A final inspection, a snag list of anything to fix, and the handover of keys, warranties and documents. Keep the approved drawings and the electrical and plumbing layouts safely: you will need them for any future work." },
      { type: "note", text: "On our projects a site engineer supervises every working day and stage-wise quality checks are shared with you. See [real progress photos](/projects/construction) from our sites." },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vaastu-tips-for-home-design",
    title: "Vaastu tips for home design: planning a house that feels right and works well",
    metaTitle: "Vaastu Tips for Home Design | Planning Rooms by Direction",
    description:
      "Traditional Vaastu guidelines for the entrance, kitchen, bedrooms, pooja room and staircase, and how architects balance them with light, ventilation and plot shape.",
    excerpt: "Traditional guidelines for the entrance, kitchen, bedrooms and pooja room, and how to balance them with light, air and the shape of your plot.",
    category: "Architecture",
    keywords: ["vaastu tips for home", "vastu house plan", "vaastu compliant home design", "east facing house vastu", "architects in bangalore"],
    published: "2026-12-01",
    updated: "2026-12-01",
    cover: "elevations/house-elevation-design-bangalore-17",
    coverAlt: "Independent house with a well-lit entrance and balanced façade",
    cta: { label: "Plan a Vaastu-aligned home with our architects", href: "/services/architecture" },
    body: [
      { type: "p", text: "For many families in South India, a new home has to be Vaastu-compliant. The good news is that most traditional Vaastu guidelines also make practical sense: they favour morning light, cross-ventilation and a calm, uncluttered centre of the house. Here are the guidelines most commonly followed, and how we plan for them." },
      { type: "note", text: "Vaastu traditions vary between families and practitioners. Use these as common starting points, and confirm specifics with your own consultant if you follow one." },
      { type: "h2", text: "Room-by-room guidelines" },
      {
        type: "table",
        head: ["Space", "Commonly preferred direction"],
        rows: [
          ["Main entrance", "North, east or north-east"],
          ["Pooja room", "North-east"],
          ["Kitchen", "South-east (the Agni corner)"],
          ["Master bedroom", "South-west"],
          ["Children's / guest bedrooms", "West or north-west"],
          ["Living room", "North or east"],
          ["Staircase", "South, west or south-west"],
          ["Toilets", "Away from the north-east"],
        ],
      },
      { type: "h2", text: "The centre and the north-east" },
      { type: "p", text: "Traditional planning keeps the centre of the home (the Brahmasthan) open and free of heavy walls or columns, and keeps the north-east light and uncluttered. In practice that often means an open living-dining area at the heart of the plan, which also helps light and air move through the house." },
      { type: "h2", text: "East-facing and west-facing plots" },
      { type: "p", text: "Many families prefer east-facing plots for their morning sun, but a west- or south-facing plot can be planned just as well. On these plots we position the entrance in a favourable segment of the front, place the staircase and heavier rooms to the south and west, and keep openings generous on the north and east." },
      { type: "h2", text: "Balancing Vaastu with light, air and budget" },
      {
        type: "ul",
        items: [
          "**Light:** rooms used in the morning, such as the kitchen and pooja room, benefit from eastern light anyway.",
          "**Ventilation:** windows on opposite walls keep rooms cool in Bengaluru's climate, whichever direction they face.",
          "**Plot shape:** on narrow 30×40 plots, not every room can sit in its ideal corner. A good plan prioritises the entrance, kitchen and master bedroom.",
          "**Budget:** planning Vaastu from the first sketch costs nothing extra. Correcting it after construction is expensive.",
        ],
      },
      { type: "h2", text: "Plan it from the first sketch" },
      { type: "p", text: "We treat Vaastu as one of the design inputs from the very first layout, along with ventilation, natural light, temperature, acoustics and cost, so the plan, the [elevation](/blog/house-elevation-design-ideas) and the structure all work together." },
    ],
    faqs: [
      { q: "Can every house be made Vaastu-compliant?", a: "Most can follow the key guidelines, especially for the entrance, kitchen, master bedroom and pooja room, when Vaastu is planned from the first layout. On narrow or irregular plots, an architect prioritises the most important placements." },
      { q: "Which direction is best for the kitchen in Vaastu?", a: "Traditional Vaastu places the kitchen in the south-east corner of the home, associated with Agni, the element of fire. North-west is a common alternative." },
    ],
  },
];

/* ------------------------------------------------------------------ */

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

/** Newest first. */
export const sortedPosts = () => [...posts].sort((a, b) => b.published.localeCompare(a.published));

/** Same category first, then the newest of the rest. */
export function relatedPosts(post: Post, n = 3) {
  const others = sortedPosts().filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, n);
}

const textOf = (b: Block): string =>
  b.type === "ul" || b.type === "ol" ? b.items.join(" ") : b.type === "table" ? b.rows.flat().join(" ") : b.type === "image" ? "" : b.text;

/** Minutes at ~200 words per minute. */
export function readingMinutes(post: Post) {
  const words = post.body.map(textOf).join(" ").split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

/** "1 December 2026": formatted from the fixed post date, so it is safe to prerender. */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
