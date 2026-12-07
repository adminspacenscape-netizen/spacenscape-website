export type GoogleReview = {
  name: string;
  /** Local image path (e.g. "/avatars/sonu-patel.svg") or external URL. Leave empty to fall back to a Google-style initial badge. */
  avatar: string;
  /** Fallback circle color when `avatar` is empty. */
  avatarBg: string;
  /** Shows the orange Google Local Guide star badge on the avatar corner. */
  isLocalGuide: boolean;
  /** Subtitle under the reviewer name, e.g. "Local Guide · 14 reviews". */
  reviewerMeta: string;
  /** Star rating from 1 to 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Relative Google-style timestamp shown next to the stars. */
  date: string;
  /** Project context displayed in the card footer. */
  project: string;
  /** Review body text. */
  quote: string;
};

export type GoogleReviewsConfig = {
  /** Aggregate rating displayed in the Google summary badge. */
  rating: number;
  /** Label next to the Google badge, e.g. "Google Reviews". */
  sourceLabel: string;
  /** Optional secondary count label, e.g. "Verified client reviews". */
  countLabel: string;
  /** Destination when clicking the Google summary pill or review link. */
  placeUrl: string;
  /** Reviews rendered across the two-row marquee. */
  reviews: GoogleReview[];
};

/**
 * Central configuration for the Google Reviews section (summary rating, fake avatars,
 * reviewer metadata, timestamps, ratings, and review copy).
 */
export const googleReviewsConfig: GoogleReviewsConfig = {
  rating: 4.6,
  sourceLabel: "Google Reviews",
  countLabel: "188 reviews",
  placeUrl:
    "https://www.google.com/maps/place/Space+N+Scape+Architects,+Constructions+%26+Interior+Designs/@12.9064652,77.5444106,17z/data=!4m8!3m7!1s0x3bae3f33be431989:0x66edf10de57425ba!8m2!3d12.9064652!4d77.5444106!9m1!1b1!16s%2Fg%2F11j8v6692z?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
  reviews: [
    {
      name: "Sonu Patel",
      avatar: "/avatars/sonu-patel.webp",
      avatarBg: "#1A73E8",
      isLocalGuide: true,
      reviewerMeta: "Local Guide · 14 reviews",
      rating: 5,
      date: "2 months ago",
      project: "G+3 home, 30×40 site",
      quote:
        "We did our full home construction and interiors with Space N Scape. Special thanks for their dedication throughout the project. They put in a lot of hard work and smart work.",
    },
    {
      name: "Ganesha B",
      avatar: "/avatars/ganesha-b.webp",
      avatarBg: "#00897B",
      isLocalGuide: true,
      reviewerMeta: "Local Guide · 22 reviews",
      rating: 5,
      date: "3 months ago",
      project: "Design & build, 14 months",
      quote:
        "Happy to get my home's architecture, interior design and build from Space N Scape. It was a 14-month journey and we are really happy with their designs, solutions and passion for the work.",
    },
    {
      name: "Meghana Kher",
      avatar: "/avatars/meghana-kher.webp",
      avatarBg: "#C2185B",
      isLocalGuide: false,
      reviewerMeta: "6 reviews",
      rating: 5,
      date: "4 months ago",
      project: "Apartment interiors",
      quote:
        "The team was always on top of pending work and arranged material-selection visits around my schedule. They accommodated a bathroom makeover I added in the last phase, and were available for support after handover.",
    },
    {
      name: "Arun Kumar KP",
      avatar: "/avatars/arun-kumar.webp",
      avatarBg: "#5E35B1",
      isLocalGuide: true,
      reviewerMeta: "Local Guide · 19 reviews",
      rating: 5,
      date: "5 months ago",
      project: "House construction with interiors",
      quote:
        "We chose them for their commitment and designs. Our house was ready in 12 months, with interiors. Very happy with their service. We will surely recommend them to friends and family.",
    },
    {
      name: "Harsha Vardhan",
      avatar: "/avatars/harsha-vardhan.webp",
      avatarBg: "#E65100",
      isLocalGuide: false,
      reviewerMeta: "4 reviews",
      rating: 5,
      date: "6 months ago",
      project: "Home interiors, 45 days",
      quote:
        "Prashanth explained everything in detail and came up with new ideas to improve the design. His designer gave us detailed sketches of how the house would look. They finished within 45 days, as promised.",
    },
    {
      name: "Gayathri Rao",
      avatar: "/avatars/gayathri-rao.webp",
      avatarBg: "#00796B",
      isLocalGuide: true,
      reviewerMeta: "Local Guide · 11 reviews",
      rating: 5,
      date: "7 months ago",
      project: "Villa interiors, Mantri Courtyard",
      quote:
        "We reached Space N Scape through a reference. From our first interaction until now, we have found them very transparent about design, materials and specifications.",
    },
    {
      name: "Rajesh Hegde",
      avatar: "/avatars/rajesh-hegde.webp",
      avatarBg: "#1565C0",
      isLocalGuide: true,
      reviewerMeta: "Local Guide · 27 reviews",
      rating: 5,
      date: "3 months ago",
      project: "Renovation, 5 months",
      quote:
        "They completed the major civil renovation and added interiors in five months. Worth going with them: they are professionals and the price is competitive with market rates.",
    },
    {
      name: "Archana Bhat",
      avatar: "/avatars/archana-bhat.webp",
      avatarBg: "#8E24AA",
      isLocalGuide: false,
      reviewerMeta: "5 reviews",
      rating: 5,
      date: "5 months ago",
      project: "3BHK flat interiors",
      quote:
        "They did impressive work on our 3BHK flat interiors, were very professional and completed the work within the timeline. We highly recommend them.",
    },
    {
      name: "Shashidhar Sheshgiri",
      avatar: "/avatars/shashidhar-sheshgiri.webp",
      avatarBg: "#455A64",
      isLocalGuide: true,
      reviewerMeta: "Local Guide · 16 reviews",
      rating: 5,
      date: "8 months ago",
      project: "New flat interiors",
      quote:
        "The interiors were done as per the committed timelines. They accommodated design iterations, were always available for queries, and handled everything with patience and teamwork.",
    },
    {
      name: "Pushpalatha B",
      avatar: "/avatars/pushpalatha-b.webp",
      avatarBg: "#2E7D32",
      isLocalGuide: false,
      reviewerMeta: "3 reviews",
      rating: 5,
      date: "9 months ago",
      project: "Home interiors",
      quote:
        "After researching and visiting multiple interior designers, I chose Space N Scape. Mr. Prashanth is professional, creative, well organised, reliable and sticks to his commitments.",
    },
    {
      name: "Asha M",
      avatar: "/avatars/asha-m.webp",
      avatarBg: "#D84315",
      isLocalGuide: false,
      reviewerMeta: "7 reviews",
      rating: 5,
      date: "10 months ago",
      project: "New house, Kengeri",
      quote:
        "We recently completed our housewarming in Kengeri. The team briefed us on the process and shared tentative costing. Their rates are very much in line with the market.",
    },
    {
      name: "Mithun Bharadwaj",
      avatar: "/avatars/mithun-bharadwaj.webp",
      avatarBg: "#283593",
      isLocalGuide: true,
      reviewerMeta: "Local Guide · 9 reviews",
      rating: 5,
      date: "1 year ago",
      project: "Home project",
      quote:
        "We are very glad that the work was completed on time. The work was constantly monitored. Happy with the service rendered.",
    },
  ],
};

