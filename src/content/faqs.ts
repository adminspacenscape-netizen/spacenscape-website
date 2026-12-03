export type Faq = { id: string; q: string; a: string };

/** Figures are the client's published rates (spacenscape.in/faqs, Dec 2026). Confirm before launch. */
export const faqs: Faq[] = [
  {
    id: "interior-cost",
    q: "How much do 2BHK and 3BHK interiors cost in Bangalore?",
    a: "Our 2BHK interior packages start from ₹3.99 lakh and 3BHK packages from ₹4.99 lakh. The base package includes a TV unit, modular kitchen with wall units and upper loft, bedroom wardrobes with lofts, a pooja or crockery unit and a shoe rack. The final cost depends on the size of your home, materials and finishes.",
  },
  {
    id: "design-cost",
    q: "What does design and construction cost per square foot?",
    a: "It depends on the scope of work, but design and construction generally starts from ₹1,950 per sq.ft. Design and consultation is charged separately at 3% of the project cost. We give you an itemised estimate after the first consultation.",
  },
  {
    id: "2bhk-timeline",
    q: "How long do 2BHK interiors take?",
    a: "Typically 6 to 8 weeks from design sign-off, depending on the amount of work and the design details.",
  },
  {
    id: "3bhk-timeline",
    q: "How long do 3BHK interiors take?",
    a: "Typically 8 to 10 weeks from design sign-off, depending on the amount of work and the design details.",
  },
  {
    id: "duplex-timeline",
    q: "How long does it take to design and build a duplex on a 30×40 site?",
    a: "Around 8 to 10 months from design to handover, depending on the scope of work, approvals and design parameters.",
  },
  {
    id: "warranty",
    q: "What warranty do you give on interiors and construction?",
    a: "Interiors carry a 5-year warranty against raw-material manufacturing defects. Construction carries a 5-year warranty on structural stability, plus the manufacturers' warranties on materials.",
  },
  {
    id: "vaastu",
    q: "Do you design Vaastu-compliant homes?",
    a: "Yes. Vaastu compliance is one of the factors we plan for from the first layout, along with ventilation, natural light, temperature, acoustics and cost.",
  },
  {
    id: "design-only",
    q: "Can I hire you only for design and use my own contractor?",
    a: "Yes. With our design-only service you get complete designs and drawings for your own contractor and materials, and our team can oversee the execution.",
  },
];

export const faqById = (id: string) => faqs.find((f) => f.id === id)!;
