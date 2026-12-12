/** Single source of truth for business details (NAP), used by the UI, metadata and JSON-LD. */
export const site = {
  name: "Space N Scape",
  legalName: "Space N Scape Architects",
  tagline: "Made with Trust",
  /** Must match the primary domain in Vercel: the apex 308-redirects to www. */
  url: "https://www.spacenscape.com",
  locale: "en_IN",
  founded: "2014",
  description:
    "Architects, house builders and interior designers in Bengaluru. Space N Scape designs, builds and furnishes homes under one roof, from floor plan and 3D elevation to construction and turnkey interiors.",
  email: "info@spacenscape.com",
  phones: [
    { display: "+91 98453 20099", tel: "+919845320099" },
    { display: "+91 90368 48020", tel: "+919036848020" },
    { display: "+91 99455 50129", tel: "+919945550129" },
    { display: "+91 98801 42844", tel: "+919880142844" },
  ],
  whatsapp: "919845320099",
  address: {
    street: "629/443/2a, Uttarahalli Main Road, Friends Colony, Vaishnavi Layout",
    locality: "Uttarahalli Hobli, Bengaluru",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560061",
    country: "IN",
  },
  // name + full address resolves to the studio's own Google listing (a single pinned marker)
  mapsPlace:
    "https://www.google.com/maps/search/?api=1&query=Space+N+Scape+Architects,+629/443/2a+Uttarahalli+Main+Road,+Vaishnavi+Layout,+Bengaluru+560061",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Space+N+Scape+Architects,+629/443/2a+Uttarahalli+Main+Road,+Vaishnavi+Layout,+Bengaluru+560061",
  mapsEmbed:
    "https://www.google.com/maps?q=Space+N+Scape+Architects,+629/443/2a+Uttarahalli+Main+Road,+Vaishnavi+Layout,+Bengaluru+560061&z=16&output=embed",
  socials: {
    instagram: "https://www.instagram.com/spacenscapedesigns/",
    facebook: "https://www.facebook.com/spacenscapearchitects/",
    youtube: "https://www.youtube.com/channel/UCUoqXWAVIHy3jn6FYyBa3Rg",
  },
  /** Localities named for local SEO. Confirm with the client. */
  areas: [
    "Uttarahalli",
    "Banashankari",
    "JP Nagar",
    "Kengeri",
    "RR Nagar",
    "Kanakapura Road",
    "Jayanagar",
    "Basavanagudi",
    "Bannerghatta Road",
    "Mysuru Road",
  ],
} as const;

export const whatsappLink = (text = "Hi Space N Scape, I'd like a free consultation for my project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type NavItem = { href: string; label: string; children?: { href: string; label: string; note: string }[] };

export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services/architecture", label: "Architecture", note: "Plans, 3D elevations, structure" },
      { href: "/services/construction", label: "Construction", note: "Turnkey house building" },
      { href: "/services/interior-design", label: "Interior Design", note: "Homes, kitchens, wardrobes" },
    ],
  },
  { href: "/about", label: "Studio" },
  { href: "/faqs", label: "Pricing & FAQs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
