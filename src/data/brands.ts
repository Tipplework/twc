import logos from "./logos.json";

/**
 * Single source of truth for client brands.
 *
 * This repository is public. Add a brand here only once the client has cleared
 * being named. Brands awaiting clearance are tracked outside the repository.
 */
export type Sector = "Alco-bev" | "Hospitality" | "Food & beverage" | "Lifestyle" | "Events" | "Real estate";

export type Brand = {
  id: string;
  name: string;
  /** Other spellings used by the CMS or older content. */
  aka?: string[];
  parent?: string;
  sector: Sector;
  years?: string;
  engagement?: "Retainer" | "Project";
  scope?: string;
  logo: keyof typeof logos;
  featured?: boolean;
  approval: "approved";
  /** Project slug, when a case study exists. */
  caseStudy?: string;
};

export const brands: Brand[] = [
  { id: "sula", name: "Sula Vineyards", sector: "Alco-bev", years: "2022–present", engagement: "Retainer", scope: "360° marketing", logo: "sula", featured: true, approval: "approved", caseStudy: "sula-vineyards" },
  { id: "paul-and-mike", name: "Paul And Mike", aka: ["Paul & Mike"], sector: "Food & beverage", years: "2022–present", engagement: "Retainer", scope: "360° marketing", logo: "paul-and-mike", featured: true, approval: "approved", caseStudy: "paul-and-mike" },
  { id: "sulafest", name: "SulaFest", parent: "Sula Vineyards", sector: "Events", years: "2022–present", engagement: "Project", scope: "Festival marketing and on-ground execution", logo: "sulafest", featured: true, approval: "approved", caseStudy: "sula-fest" },
  { id: "zomato", name: "Zomato", sector: "Food & beverage", years: "2025", engagement: "Project", scope: "Regional print and on-ground campaign", logo: "zomato", approval: "approved", caseStudy: "zomato" },
  { id: "forbes", name: "Forbes India W-Power", aka: ["Forbes"], sector: "Events", years: "2025", engagement: "Project", scope: "Event marketing collateral", logo: "forbes", featured: true, approval: "approved", caseStudy: "forbes-w-power" },
  { id: "provogue", name: "Provogue Luggage", aka: ["Provogue"], sector: "Lifestyle", years: "2024–25", engagement: "Retainer", scope: "360° marketing", logo: "provogue", featured: true, approval: "approved", caseStudy: "provogue" },
  { id: "rasa", name: "RĀSĀ", aka: ["Rasa"], parent: "Sula Vineyards", sector: "Alco-bev", years: "2022–present", engagement: "Retainer", scope: "360° marketing", logo: "rasa", approval: "approved", caseStudy: "rasa" },
  { id: "sprig", name: "SPRIG", sector: "Food & beverage", years: "2022–present", engagement: "Retainer", scope: "360° marketing", logo: "sprig", featured: true, approval: "approved", caseStudy: "sprig" },
  { id: "the-source", name: "The Source", parent: "Sula Vineyards", sector: "Hospitality", years: "2022–present", engagement: "Retainer", scope: "360° marketing", logo: "the-source", approval: "approved", caseStudy: "the-source" },
  { id: "york", name: "York Winery", parent: "Sula Vineyards", sector: "Alco-bev", years: "2022–present", engagement: "Retainer", scope: "360° marketing", logo: "york", approval: "approved", caseStudy: "york-winery" },
  { id: "naar", name: "Naar", sector: "Hospitality", years: "2024–25", engagement: "Project", scope: "Social media and editing", logo: "naar", featured: true, approval: "approved", caseStudy: "naar" },
  { id: "beyond", name: "Beyond by Sula", parent: "Sula Vineyards", sector: "Hospitality", years: "2022–present", engagement: "Retainer", scope: "360° marketing", logo: "beyond", approval: "approved", caseStudy: "beyond-by-sula" },
  { id: "dsg", name: "DSG Consumer Partners", aka: ["DSG"], sector: "Events", years: "2025–26", engagement: "Project", scope: "Event collateral, production and content", logo: "dsg", approval: "approved", caseStudy: "DSG" },
  { id: "space", name: "Space Coffee", aka: ["Space"], sector: "Food & beverage", years: "2023", engagement: "Project", scope: "Identity, logo and packaging", logo: "space", approval: "approved", caseStudy: "space" },
  { id: "estate-monkeys", name: "Estate Monkeys", aka: ["Estate Monkey"], sector: "Food & beverage", years: "2023", engagement: "Project", scope: "Identity, logo and packaging", logo: "estate-monkeys", approval: "approved", caseStudy: "estate-monkeys" },
  { id: "momo-land", name: "Momo Land", aka: ["Momoland"], sector: "Hospitality", years: "2024", engagement: "Project", scope: "Complete visual identity", logo: "momo-land", approval: "approved", caseStudy: "momoland" },
  { id: "buns-and-slices", name: "Buns & Slices", sector: "Hospitality", years: "2024", engagement: "Project", scope: "Complete visual identity", logo: "buns-and-slices", approval: "approved", caseStudy: "buns-and-slices" },
  { id: "matero", name: "Matero", sector: "Food & beverage", years: "2023", engagement: "Project", scope: "Identity, logo and packaging", logo: "matero", approval: "approved" },
  { id: "zealo", name: "Zealo", sector: "Food & beverage", years: "2025", engagement: "Retainer", scope: "Brand refresh, social and content", logo: "zealo", approval: "approved" },
  { id: "vliv", name: "VLIV", sector: "Real estate", years: "2025", engagement: "Retainer", scope: "Brand identity, mascot and outdoor", logo: "vliv", approval: "approved" },
  { id: "copper-grillhouse", name: "Copper Grillhouse", sector: "Hospitality", engagement: "Project", scope: "Complete visual identity", logo: "copper-grillhouse", approval: "approved" },
  { id: "british-brewing", name: "British Brewing Company", aka: ["British Brewing Co"], sector: "Hospitality", engagement: "Project", scope: "Complete visual identity", logo: "british-brewing", approval: "approved" },
  { id: "elaan", name: "Elaan", sector: "Alco-bev", logo: "elaan", approval: "approved" },
  { id: "shakacan", name: "ShakaCan", sector: "Alco-bev", logo: "shakacan", approval: "approved" },
  { id: "kiddopia", name: "Kiddopia", sector: "Lifestyle", logo: "kiddopia", approval: "approved" },
];

const key = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
const lookup = new Map(brands.flatMap((brand) => [brand.name, ...(brand.aka || [])].map((name) => [key(name), brand] as const)));

export const findBrand = (name: string) => lookup.get(key(name));
export const logoSize = (logo: string) => (logos as Record<string, { w: number; h: number; ink: number }>)[logo];
