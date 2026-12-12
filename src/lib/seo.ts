import type { Metadata } from "next";
import { site } from "./site";
import type { Faq } from "@/content/faqs";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** key of public/og/<key>.jpg (see media-src/og.json) */
  og?: string;
  keywords?: string[];
  /** Use the title as-is, without the " | Space N Scape" suffix */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, og = "default", keywords, absoluteTitle }: PageMeta): Metadata {
  const image = { url: `/og/${og}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

const abs = (path: string) => new URL(path, site.url).toString();

export const businessId = `${site.url}/#business`;

/** HomeAndConstructionBusiness: the main local-SEO entity, rendered on every page from the root layout. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBusiness", "ProfessionalService"],
        "@id": businessId,
        name: site.name,
        legalName: site.legalName,
        alternateName: ["SNS Architects", "Space N Scape Architects & Interior Designers"],
        slogan: site.tagline,
        description: site.description,
        url: site.url,
        logo: abs("/icon.png"),
        image: abs("/og/default.jpg"),
        email: site.email,
        telephone: site.phones[0].tel,
        contactPoint: site.phones.map((p) => ({ "@type": "ContactPoint", telephone: p.tel, contactType: "customer service", areaServed: "IN" })),
        foundingDate: site.founded,
        founder: { "@type": "Person", name: "Prashanth Rao", jobTitle: "Founder & CEO" },
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        hasMap: site.mapsPlace,
        areaServed: [
          { "@type": "City", name: "Bengaluru" },
          { "@type": "City", name: "Mysuru" },
          { "@type": "State", name: "Karnataka" },
        ],
        knowsAbout: ["Residential architecture", "3D elevation design", "Structural design", "House construction", "Interior design", "Modular kitchens", "Vaastu"],
        makesOffer: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Architecture & 3D elevation design", url: abs("/services/architecture") } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Turnkey house construction", url: abs("/services/construction") } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior design & execution", url: abs("/services/interior-design") } },
        ],
        sameAs: Object.values(site.socials),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": businessId },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(s: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "Bengaluru" },
  };
}

export function galleryJsonLd(g: { name: string; description: string; path: string; images: { src: string; alt: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: g.name,
    description: g.description,
    url: abs(g.path),
    author: { "@id": businessId },
    image: g.images.slice(0, 30).map((im) => ({
      "@type": "ImageObject",
      contentUrl: abs(`${im.src}-1600.webp`),
      caption: im.alt,
      creator: { "@id": businessId },
      copyrightHolder: { "@id": businessId },
    })),
  };
}

/** BlogPosting for an article page; the business is the author and publisher. */
export function articleJsonLd(a: { title: string; description: string; path: string; image: string; published: string; updated: string; keywords: string[]; section: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    image: abs(a.image),
    datePublished: a.published,
    dateModified: a.updated,
    articleSection: a.section,
    keywords: a.keywords.join(", "),
    inLanguage: "en-IN",
    mainEntityOfPage: abs(a.path),
    url: abs(a.path),
    author: { "@id": businessId },
    publisher: { "@id": businessId },
  };
}
