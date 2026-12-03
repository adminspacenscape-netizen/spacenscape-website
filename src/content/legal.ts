import type { Block } from "./blog";
import { site } from "@/lib/site";

/**
 * Privacy policy and terms of use. Written to match how this site actually works:
 * the enquiry form opens WhatsApp (nothing is stored by the website), fonts and videos are
 * self-hosted, the Google map loads only when scrolled to, and there are no analytics or ad cookies.
 * Update these if analytics, a form backend or a chat widget is added. Have the client's
 * lawyer review both before launch.
 */
export const LEGAL_EFFECTIVE = "2026-12-03";

const contact = `**${site.legalName}**, ${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}. Email: [${site.email}](mailto:${site.email}). Phone: ${site.phones[0].display}.`;

export const privacy: Block[] = [
  { type: "p", text: `This policy explains what personal data ${site.name} ("we", "us") collects through ${site.url.replace("https://", "")} (the "website"), why, and the choices you have. It is written in line with India's Digital Personal Data Protection Act, 2023.` },
  { type: "h2", text: "Who we are" },
  { type: "p", text: contact },
  { type: "h2", text: "What we collect and why" },
  { type: "h3", text: "When you send an enquiry" },
  { type: "p", text: "Our enquiry form asks for your name, phone number and, optionally, your email, site location, plot size and a message. When you submit it, the form **opens WhatsApp** with your details written into a message to us. The website itself does not store or transmit these details anywhere else. The message reaches us only if you send it in WhatsApp, and it is then handled under WhatsApp's own terms and privacy policy." },
  { type: "h3", text: "When you call, email or message us" },
  { type: "p", text: "If you contact us by phone, email or WhatsApp, we receive the details you share, such as your name, number, email address and information about your project." },
  { type: "h3", text: "How we use it" },
  {
    type: "ul",
    items: [
      "To reply to your enquiry and arrange a consultation or site visit",
      "To prepare estimates, designs and proposals you ask for",
      "To deliver and support a project if you become a client",
      "To meet legal, tax and accounting obligations",
    ],
  },
  { type: "p", text: "We do **not** sell your personal data, and we do not use it for third-party advertising." },
  { type: "h2", text: "Cookies and third parties" },
  { type: "p", text: "The website does not use analytics, advertising or tracking cookies. Our fonts, images and videos are served from our own website." },
  {
    type: "ul",
    items: [
      "**Google Maps.** The map on our contact page is loaded from Google when you scroll to it. Google may set cookies and collect usage data under the [Google Privacy Policy](https://policies.google.com/privacy).",
      "**Hosting.** The website is hosted by Vercel, whose servers keep standard technical logs (such as IP address, browser type and the pages requested) for security and to keep the service running.",
      "**Links.** Links to WhatsApp, Instagram, Facebook and YouTube take you to those services, which have their own privacy policies.",
    ],
  },
  { type: "h2", text: "How long we keep it" },
  { type: "p", text: "We keep enquiry details for as long as needed to respond and follow up, and project records for as long as the project, its warranty period and the law require. After that we delete them." },
  { type: "h2", text: "Your rights" },
  {
    type: "ul",
    items: [
      "Ask what personal data we hold about you and how we use it",
      "Ask us to correct, complete or update it",
      "Ask us to erase it, where we are not required to keep it by law",
      "Withdraw consent you have given, at any time",
      "Nominate another person to exercise these rights on your behalf",
    ],
  },
  { type: "p", text: `To make a request or raise a concern, write to [${site.email}](mailto:${site.email}). We will respond within a reasonable time. If you are not satisfied with our response, you may complain to the Data Protection Board of India.` },
  { type: "h2", text: "Security" },
  { type: "p", text: "We take reasonable technical and organisational measures to protect the personal data we hold. No method of transmission or storage is completely secure, but we work to protect your information and limit who can access it." },
  { type: "h2", text: "Children" },
  { type: "p", text: "The website is meant for adults planning building or interior projects. We do not knowingly collect personal data from children." },
  { type: "h2", text: "Changes to this policy" },
  { type: "p", text: "We may update this policy from time to time. The date at the top of this page shows when it last changed." },
];

export const terms: Block[] = [
  { type: "p", text: `These terms apply to your use of ${site.url.replace("https://", "")} (the "website"), run by ${site.legalName} ("we", "us"). By using the website you agree to them.` },
  { type: "h2", text: "Information on this website" },
  { type: "p", text: "The website gives general information about our architecture, construction and interior design services. We try to keep it accurate and up to date, but it is not professional advice for your particular project, and we may change it at any time without notice." },
  { type: "h2", text: "Prices, estimates and timelines" },
  {
    type: "ul",
    items: [
      "Prices shown, such as rates per sq.ft and package prices, are **starting prices** for a standard specification.",
      "Figures from the cost estimator are **indicative only** and are not a quotation.",
      "Timelines are typical durations and depend on scope, approvals, site conditions and design decisions.",
      "A binding price, scope, schedule and warranty exist only in a written agreement signed by both parties, after a consultation and, where needed, a site survey.",
    ],
  },
  { type: "h2", text: "Images and designs" },
  { type: "p", text: "Many images on the website are 3D renderings of designs. They show the intended design and may differ from the finished building in materials, colours, landscaping and furniture. Photographs show completed or in-progress work." },
  { type: "h2", text: "Intellectual property" },
  { type: "p", text: "The designs, drawings, renderings, photographs, videos, text and branding on this website belong to us or are used with permission. You may view them and share links to our pages, but you may not copy, reproduce, modify or use them commercially, or build from our designs, without our written permission." },
  { type: "h2", text: "Enquiries" },
  { type: "p", text: "Sending an enquiry does not create a contract or oblige either party to work together. Please do not send confidential documents until we have agreed how they will be handled." },
  { type: "h2", text: "Links to other websites" },
  { type: "p", text: "The website links to services such as WhatsApp, Google Maps, Instagram, Facebook and YouTube. We do not control them and are not responsible for their content or practices." },
  { type: "h2", text: "Acceptable use" },
  { type: "p", text: "Do not misuse the website, for example by trying to gain unauthorised access, disrupting it, or using it to send unlawful or harmful content." },
  { type: "h2", text: "Liability" },
  { type: "p", text: "The website is provided \"as is\". To the extent the law allows, we are not liable for any loss arising from use of, or reliance on, the website or its content. Nothing in these terms limits liability that cannot be limited by law, or our obligations under a signed project agreement." },
  { type: "h2", text: "Governing law" },
  { type: "p", text: "These terms are governed by the laws of India. The courts in Bengaluru, Karnataka have exclusive jurisdiction over any dispute about them." },
  { type: "h2", text: "Changes and contact" },
  { type: "p", text: `We may update these terms; the date at the top of this page shows the latest version. Questions? ${contact}` },
];
