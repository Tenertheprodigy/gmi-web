export const categories = [
  "Grains and cereals",
  "Oilseeds",
  "Nuts",
  "Spices and herbs",
  "Cash crops",
  "Agricultural supplies",
] as const;
export type Product = {
  slug: string;
  name: string;
  category: (typeof categories)[number];
  description: string;
  image: string;
  alt: string;
  confirmed: boolean;
  specifications: string[];
  packaging?: string;
};
export const products: Product[] = [
  {
    slug: "sesame-seeds",
    name: "Sesame seeds",
    category: "Oilseeds",
    description:
      "Versatile oilseeds for food production, processing and ingredient sourcing.",
    image: "/images/sesame.jpg",
    alt: "Close-up of sesame seeds",
    confirmed: false,
    specifications: [
      "Hulled or unhulled requirements",
      "Purity and moisture requirements",
      "Intended food or processing application",
    ],
  },
  {
    slug: "soybeans",
    name: "Soybeans",
    category: "Oilseeds",
    description:
      "A versatile crop for food, feed and agricultural processing applications.",
    image: "/images/soybeans.jpg",
    alt: "Harvested soybeans",
    confirmed: false,
    specifications: [
      "Intended end use",
      "Protein and moisture requirements",
      "Buyer-specific quality criteria",
    ],
  },
  {
    slug: "cashew-nuts",
    name: "Cashew nuts",
    category: "Nuts",
    description:
      "Cashew sourcing enquiries for food businesses and ingredient processors.",
    image: "/images/cashew.jpg",
    alt: "Close-up of cashew nuts",
    confirmed: false,
    specifications: [
      "Raw nut or kernel requirements",
      "Grade and sizing requirements",
      "Quality inspection criteria",
    ],
  },
  {
    slug: "hibiscus",
    name: "Dried hibiscus flowers",
    category: "Spices and herbs",
    description:
      "Distinctive botanical material for beverages and food ingredient applications.",
    image: "/images/hibiscus.jpg",
    alt: "Dried hibiscus calyces",
    confirmed: false,
    specifications: [
      "Whole or cut requirements",
      "Moisture and cleanliness criteria",
      "Intended beverage or ingredient use",
    ],
  },
  {
    slug: "ginger",
    name: "Ginger",
    category: "Spices and herbs",
    description:
      "Aromatic ginger for ingredient sourcing and food processing enquiries.",
    image: "/images/ginger.jpg",
    alt: "Fresh ginger roots",
    confirmed: false,
    specifications: [
      "Fresh or dried requirements",
      "Whole or split requirements",
      "Buyer-defined quality and moisture criteria",
    ],
  },
  {
    slug: "cocoa",
    name: "Cocoa",
    category: "Cash crops",
    description:
      "Cocoa procurement enquiries for chocolate and ingredient production.",
    image: "/images/cocoa.jpg",
    alt: "Cocoa beans",
    confirmed: false,
    specifications: [
      "Fermentation and drying requirements",
      "Bean quality assessment",
      "Origin and traceability documentation",
    ],
  },
  {
    slug: "maize",
    name: "Maize",
    category: "Grains and cereals",
    description:
      "Grain sourcing enquiries for food, feed and industrial processing.",
    image: "/images/maize.jpg",
    alt: "Harvested maize cobs",
    confirmed: false,
    specifications: [
      "White or yellow maize requirements",
      "Moisture and quality criteria",
      "Intended processing application",
    ],
  },
  {
    slug: "palm-oil",
    name: "Palm oil",
    category: "Cash crops",
    description:
      "Agricultural oil sourcing enquiries for food and manufacturing uses.",
    image: "/images/palm-oil.jpg",
    alt: "Oil palm fruit",
    confirmed: false,
    specifications: [
      "Crude or refined requirements",
      "Buyer-defined quality parameters",
      "Sourcing and traceability requirements",
    ],
  },
];
export function getVisibleProducts() {
  const preview =
    process.env.NODE_ENV !== "production" &&
    process.env.SHOW_EXAMPLE_PRODUCTS !== "false";
  return products.filter((product) => product.confirmed || preview);
}
