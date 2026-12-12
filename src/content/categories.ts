/**
 * Portfolio categories. Each one maps to a folder in media-src/ and gets its own
 * indexable page at /projects/<slug>, written around the search phrase people use.
 */
export type Category = {
  slug: string;
  label: string;
  /** One line for cards and menus. */
  short: string;
  h1: string;
  /** Explicit two-line split for the category page hero so every tab keeps the same heading height. */
  h1Lines: [string, string];
  metaTitle: string;
  metaDescription: string;
  /** Search phrases for the gallery page. */
  keywords?: string[];
  intro: string[];
  /** Base alt text; the image number is appended. */
  alt: string;
  cover: number;
  /** Which discipline the category belongs to. */
  service: "architecture" | "construction" | "interior-design";
};

export const categories: Category[] = [
  {
    slug: "elevations",
    label: "3D Elevations",
    short: "Front elevations for independent houses, duplexes and apartments",
    h1: "3D house elevation designs",
    h1Lines: ["3D house", "elevation designs"],
    metaTitle: "3D House Elevation Designs in Bangalore | Modern Front Elevations",
    metaDescription:
      "Browse 85 modern 3D front elevation designs for G+1 to G+4 houses, duplexes and apartments in Bengaluru, designed by Space N Scape Architects.",
    keywords: ["3d elevation design", "house front elevation designs", "modern house elevation", "elevation design bangalore", "30x40 house elevation", "g+2 elevation design"],
    intro: [
      "An elevation is the first thing your neighbours see and the last thing you want to change. We model every façade in 3D, with real materials, lighting and landscaping, so you can approve the look of your home before a single brick is laid.",
      "These are elevations we have designed for independent houses, duplexes on 30×40 sites, and multi-storey residences across Bengaluru: contemporary boxes, wood and stone cladding, deep balconies, and Vaastu-aligned entrances.",
    ],
    alt: "Modern house front elevation 3D design, Bengaluru",
    cover: 75,
    service: "architecture",
  },
  {
    slug: "living-room",
    label: "Living Rooms",
    short: "TV units, false ceilings, foyers and double-height living spaces",
    h1: "Living room interior designs",
    h1Lines: ["Living room", "interior designs"],
    metaTitle: "Living Room Interior Design in Bangalore | TV Units & False Ceilings",
    metaDescription:
      "Living room interiors by Space N Scape: TV unit walls, false ceilings, foyers, staircases and double-height lounges for apartments and villas in Bengaluru.",
    keywords: ["living room interior design", "tv unit design", "false ceiling design for living room", "living room design bangalore", "hall interior design"],
    intro: [
      "The living room carries the most traffic and the most opinions. We plan it around how your family actually sits, hosts and watches, then layer in the TV wall, storage, false ceiling and lighting so it all reads as one composed space.",
      "Below are living rooms, foyers and staircases from apartments and independent homes we have designed and delivered.",
    ],
    alt: "Living room interior design with TV unit and false ceiling, Bengaluru",
    cover: 35,
    service: "interior-design",
  },
  {
    slug: "bedroom",
    label: "Bedrooms",
    short: "Master bedrooms, wardrobes and upholstered headboard walls",
    h1: "Bedroom interior designs",
    h1Lines: ["Bedroom", "interior designs"],
    metaTitle: "Bedroom Interior Design in Bangalore | Master Bedrooms & Wardrobes",
    metaDescription:
      "Master bedroom and wardrobe designs by Space N Scape interior designers in Bengaluru: headboard walls, sliding wardrobes, dressers and soft lighting.",
    keywords: ["bedroom interior design", "master bedroom design", "wardrobe design for bedroom", "bedroom design bangalore", "bed back panel design"],
    intro: [
      "Bedrooms are where we slow the design down: warmer materials, softer light, and storage that keeps the room calm. Every wardrobe is drawn to your clothes, not a catalogue size.",
      "Master bedrooms, guest rooms and wardrobe walls from our recent projects.",
    ],
    alt: "Master bedroom interior with headboard wall and wardrobe, Bengaluru",
    cover: 22,
    service: "interior-design",
  },
  {
    slug: "kitchen",
    label: "Modular Kitchens",
    short: "Parallel, L-shaped and island kitchens with full-height storage",
    h1: "Modular kitchen designs",
    h1Lines: ["Modular", "kitchen designs"],
    metaTitle: "Modular Kitchen Designs in Bangalore | L-Shaped, Parallel & Island",
    metaDescription:
      "Modular kitchen designs for apartments and villas in Bengaluru: L-shaped, parallel and island layouts, tall units, lofts and utility areas by Space N Scape.",
    keywords: ["modular kitchen design", "l shaped modular kitchen", "parallel kitchen design", "island kitchen design", "modular kitchen bangalore"],
    intro: [
      "A good kitchen is a workflow before it is a finish. We plan the cooking triangle, appliance heights, lofts and the utility area first, then choose shutters, counters and lighting that will survive Indian cooking.",
      "Modular kitchens we have designed for flats and independent houses, from compact parallel layouts to open island kitchens.",
    ],
    alt: "Modular kitchen design with tall units and loft storage, Bengaluru",
    cover: 14,
    service: "interior-design",
  },
  {
    slug: "dining",
    label: "Dining",
    short: "Dining areas, crockery units and open-plan layouts",
    h1: "Dining room interior designs",
    h1Lines: ["Dining room", "interior designs"],
    metaTitle: "Dining Room Interior Design in Bangalore | Crockery Units & Lighting",
    metaDescription:
      "Dining room and crockery unit designs by Space N Scape: statement lighting, panelled walls and open-plan dining for homes in Bengaluru.",
    keywords: ["dining room interior design", "crockery unit design", "dining area design", "dining room lighting ideas"],
    intro: [
      "Dining is where the kitchen meets the living room, so it has to work with both. We use lighting, a crockery or display unit and a defined ceiling to give the table a room of its own, even in an open plan.",
    ],
    alt: "Dining room interior with pendant lighting and crockery unit, Bengaluru",
    cover: 4,
    service: "interior-design",
  },
  {
    slug: "kids-room",
    label: "Kids' Rooms",
    short: "Bunk beds, study corners and rooms that grow with them",
    h1: "Kids' room interior designs",
    h1Lines: ["Kids’ room", "interior designs"],
    metaTitle: "Kids Room Interior Design in Bangalore | Bunk Beds & Study Units",
    metaDescription:
      "Kids' bedroom designs by Space N Scape interior designers in Bengaluru: shared rooms, bunk beds, study units and playful, durable finishes.",
    keywords: ["kids room interior design", "bunk bed design", "kids bedroom design", "study table design for kids"],
    intro: [
      "Children's rooms need to work for a five-year-old and a fifteen-year-old. We design durable, easy-to-clean rooms with study corners and storage that can be restyled as they grow.",
    ],
    alt: "Kids bedroom interior design with study unit, Bengaluru",
    cover: 1,
    service: "interior-design",
  },
  {
    slug: "construction",
    label: "On Site",
    short: "Real progress photos: footings, columns, slabs and brickwork",
    h1: "House construction, from our sites",
    h1Lines: ["House construction,", "from our sites"],
    metaTitle: "House Construction Progress in Bangalore | Space N Scape Sites",
    metaDescription:
      "Real photos from Space N Scape construction sites in Bengaluru: excavation, footings, column reinforcement, RCC slabs and brickwork, supervised every day.",
    keywords: ["house construction bangalore", "house construction photos", "construction company bangalore", "residential construction projects"],
    intro: [
      "Renders sell a house; site work makes it last. These unedited photos are from our own sites: marking and excavation, footings, column cages, plinth beams, slab reinforcement and masonry.",
      "Every stage is checked by our site engineer before the next one starts, and you get regular photo updates like these throughout the build.",
    ],
    alt: "House construction site progress, Bengaluru",
    cover: 13,
    service: "construction",
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
