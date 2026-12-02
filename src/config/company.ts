export const company = {
  name: "GMI Agro Solutions Ltd",
  registration: "RC 9146679",
  country: "Nigeria",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "",
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "",
  description:
    "GMI Agro Solutions Ltd is a Nigerian agricultural trading company focused on sourcing, procurement, import, export and distribution of agricultural commodities, connecting producers and businesses with domestic and international markets.",
  mission:
    "To facilitate efficient and responsible agricultural trade by connecting producers, suppliers and buyers across domestic and international markets.",
  vision:
    "To develop into a trusted agricultural trading company connecting African agricultural resources with global commercial opportunities.",
  review: {
    companyDetailsApproved: false,
    legalContentApproved: false,
    productCatalogueApproved: false,
  },
};
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const launchApproved = process.env.SITE_LAUNCH_APPROVED === "true";
export const navigation = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Products", "/products"],
  ["Our Services", "/services"],
  ["Global Trade", "/global-trade"],
  ["Contact", "/contact"],
] as const;
export const principles = [
  {
    title: "Quality at the source",
    text: "Quality-focused procurement, guided by each buyer’s specifications and intended use.",
  },
  {
    title: "Clarity in every exchange",
    text: "Transparent business practices, clear documentation and agreed commercial terms.",
  },
  {
    title: "Responsibility in our roots",
    text: "Responsible agricultural sourcing and considered supplier relationships.",
  },
  {
    title: "Care from origin to destination",
    text: "Reliable trade coordination across procurement, documentation and logistics.",
  },
  {
    title: "Relationships that grow",
    text: "A long-term approach to commercial relationships with producers, suppliers and buyers.",
  },
];
