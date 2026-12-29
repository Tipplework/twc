import logos from "./logos.json";

/**
 * Single source of truth for client brands.
 *
 * This repository is public. The founders authorised naming every brand below
 * from the agency's work history. Keep contacts, fees, results and
 * internal notes out of this file.
 */
export type Sector = "Alco-bev" | "Hospitality" | "Food & beverage" | "Wellness" | "Lifestyle" | "Events" | "Technology" | "Real estate";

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
  /** Leave out only when no genuine artwork has been found. The name is shown instead. */
  logo?: keyof typeof logos;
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
  { id: "momo-land", parent: "K Hospitality", name: "Momo Land", aka: ["Momoland"], sector: "Hospitality", years: "2024", engagement: "Project", scope: "Complete visual identity", logo: "momo-land", approval: "approved", caseStudy: "momoland" },
  { id: "buns-and-slices", parent: "K Hospitality", name: "Buns & Slices", sector: "Hospitality", years: "2024", engagement: "Project", scope: "Complete visual identity", logo: "buns-and-slices", approval: "approved", caseStudy: "buns-and-slices" },
  { id: "matero", name: "Matero", sector: "Food & beverage", years: "2023", engagement: "Project", scope: "Identity, logo and packaging", logo: "matero", approval: "approved" },
  { id: "zealo", name: "Zealo", sector: "Food & beverage", years: "2025", engagement: "Retainer", scope: "Brand refresh, social and content", logo: "zealo", approval: "approved", caseStudy: "zealo" },
  { id: "vliv", name: "VLIV", sector: "Real estate", years: "2025", engagement: "Retainer", scope: "Brand identity, mascot and outdoor", logo: "vliv", approval: "approved", caseStudy: "vliv" },
  { id: "copper-grillhouse", parent: "K Hospitality", name: "Copper Grillhouse", sector: "Hospitality", years: "2023–present", engagement: "Project", scope: "Complete visual identity", logo: "copper-grillhouse", approval: "approved", caseStudy: "k-hospitality" },
  { id: "british-brewing", parent: "K Hospitality", name: "British Brewing Company", aka: ["British Brewing Co"], sector: "Hospitality", years: "2023–present", engagement: "Project", scope: "Complete visual identity", logo: "british-brewing", approval: "approved", caseStudy: "k-hospitality" },
  { id: "elaan", name: "Elaan", sector: "Alco-bev", logo: "elaan", approval: "approved" },
  { id: "shakacan", name: "ShakaCan", sector: "Alco-bev", logo: "shakacan", approval: "approved" },
  { id: "kiddopia", name: "Kiddopia", sector: "Lifestyle", logo: "kiddopia", approval: "approved" },
  { id: "game-on", name: "Game On", aka: ["Game On by Sula"], parent: "Sula Vineyards", sector: "Alco-bev", years: "2026", engagement: "Retainer", scope: "Launch strategy and campaign", logo: "game-on", featured: true, approval: "approved", caseStudy: "game-on" },
  { id: "shaze", name: "Shazé", aka: ["Shaze"], sector: "Lifestyle", years: "2026", engagement: "Retainer", scope: "Positioning, marketing and creative", logo: "shaze", featured: true, approval: "approved", caseStudy: "shaze" },
  { id: "fujifilm", name: "Fujifilm Professional Cameras", aka: ["Fujifilm"], sector: "Technology", years: "2026–present", engagement: "Retainer", scope: "Creative agency for offline work", logo: "fujifilm", featured: true, approval: "approved", caseStudy: "fujifilm" },
  { id: "bhut", name: "Bhut by SPRIG", aka: ["Bhut", "Bhut by Sprig"], parent: "SPRIG", sector: "Food & beverage", years: "2026–present", engagement: "Retainer", scope: "Brand identity and 360° marketing", logo: "bhut", featured: true, approval: "approved", caseStudy: "bhut" },
  { id: "smoke-lab", name: "Smoke Lab", aka: ["Smoke Labs", "Smoke Lab Vodka"], sector: "Alco-bev", years: "2026", engagement: "Retainer", scope: "Brand refresh and creative", logo: "smoke-lab", featured: true, approval: "approved" },
  { id: "k-hospitality", name: "K Hospitality", aka: ["K-Hospitality"], sector: "Hospitality", years: "2023–present", engagement: "Project", scope: "Identities for eight restaurant brands", logo: "k-hospitality", featured: true, approval: "approved", caseStudy: "k-hospitality" },
  { id: "stranger-and-sons", name: "Stranger & Sons", aka: ["Stranger and Sons"], sector: "Alco-bev", years: "2025", engagement: "Retainer", scope: "Campaigns, shoots and merchandise", logo: "stranger-and-sons", approval: "approved" },
  { id: "tanishq", name: "Tanishq", sector: "Lifestyle", years: "2025", engagement: "Project", scope: "Influencer marketing", logo: "tanishq", approval: "approved" },
  { id: "wellbeing", name: "Wellbeing Nutrition", sector: "Wellness", years: "2026", engagement: "Project", scope: "AI-assisted films", logo: "wellbeing", approval: "approved" },
  { id: "domaine-sula", name: "Domaine Sula", parent: "Sula Vineyards", sector: "Hospitality", years: "2022–present", engagement: "Retainer", scope: "360° marketing", logo: "domaine-sula", approval: "approved", caseStudy: "domaine-sula" },
  { id: "the-haven", name: "The Haven by Sula", aka: ["Haven", "The Haven"], parent: "Sula Vineyards", sector: "Hospitality", years: "2022–present", engagement: "Retainer", scope: "Identity and 360° marketing", logo: "the-haven", approval: "approved", caseStudy: "the-haven" },
  { id: "otherside", name: "Otherside Whiskey", aka: ["Otherside"], sector: "Alco-bev", years: "2025", engagement: "Retainer", scope: "Launch campaign and trade marketing", logo: "otherside", approval: "approved", caseStudy: "otherside" },
  { id: "lost-and-found", name: "Lost & Found Rum", aka: ["Lost & Found"], sector: "Alco-bev", years: "2025", engagement: "Retainer", scope: "Launch and trade marketing", approval: "approved" },
  { id: "short-story", name: "Short Story", sector: "Alco-bev", years: "2025", engagement: "Retainer", scope: "Label design", logo: "short-story", approval: "approved", caseStudy: "short-story" },
  { id: "pitbull", name: "Pitbull Rum", sector: "Alco-bev", years: "2024", engagement: "Project", scope: "Visual and brand strategy, merchandise", logo: "pitbull", approval: "approved" },
  { id: "vallonne", name: "Vallonné Vineyards", aka: ["Vallonne", "Vallonne Vineyards"], sector: "Alco-bev", years: "2026", engagement: "Project", scope: "Label redesign", logo: "vallonne", approval: "approved" },
  { id: "sobriety-sips", name: "Sobriety Sips", sector: "Alco-bev", years: "2024", engagement: "Project", scope: "Packaging and labels", logo: "sobriety-sips", approval: "approved" },
  { id: "terps", name: "Terps & Co", sector: "Alco-bev", years: "2024", engagement: "Project", scope: "Research and marketing", logo: "terps", approval: "approved" },
  { id: "rhythm", name: "Rhythm Winery", sector: "Alco-bev", years: "2023", engagement: "Project", scope: "Design and marketing", logo: "rhythm", approval: "approved" },
  { id: "fruzzante", name: "Fruzzante", aka: ["Fruzzanté"], sector: "Alco-bev", years: "2023", engagement: "Project", scope: "Design and marketing", logo: "fruzzante", approval: "approved" },
  { id: "soma", name: "Soma Vine Village", aka: ["Soma"], sector: "Alco-bev", years: "2023", engagement: "Project", scope: "Design and marketing", logo: "soma", approval: "approved" },
  { id: "chaat-bazaar", name: "Chaat Bazaar UAE", aka: ["Chaat Bazaar"], sector: "Hospitality", years: "2026", engagement: "Project", scope: "Restaurant rebrand", logo: "chaat-bazaar", approval: "approved" },
  { id: "desi-streat", name: "Desi Streat", parent: "K Hospitality", sector: "Hospitality", years: "2023–present", engagement: "Project", scope: "Complete visual identity", logo: "desi-streat", approval: "approved", caseStudy: "k-hospitality" },
  { id: "china-south", name: "China South", parent: "K Hospitality", sector: "Hospitality", years: "2023–present", engagement: "Project", scope: "Complete visual identity", logo: "china-south", approval: "approved", caseStudy: "china-south" },
  { id: "around-the-globe", name: "Around the Globe", parent: "K Hospitality", sector: "Hospitality", years: "2023–present", engagement: "Project", scope: "Complete visual identity", logo: "around-the-globe", approval: "approved", caseStudy: "k-hospitality" },
  { id: "copper-chimney-malaysia", name: "Copper Chimney Malaysia", aka: ["Copper Chimney", "Malaysia"], parent: "K Hospitality", sector: "Hospitality", years: "2023–present", engagement: "Project", scope: "Design", logo: "copper-chimney", approval: "approved", caseStudy: "k-hospitality" },
  { id: "ageasy", name: "AGEasy by Antara", aka: ["AGEasy"], sector: "Wellness", years: "2026", engagement: "Project", scope: "AI-assisted films", logo: "ageasy", approval: "approved" },
  { id: "be-bodywise", name: "Be Bodywise", aka: ["Bodywise"], sector: "Wellness", years: "2025", engagement: "Project", scope: "Influencer marketing", logo: "be-bodywise", approval: "approved" },
  { id: "mymoveabroad", name: "MyMoveAbroad", sector: "Technology", years: "2025", engagement: "Project", scope: "Rebrand, website and collateral", logo: "mymoveabroad", approval: "approved", caseStudy: "mymoveabroad" },
  { id: "variabl", name: "Variabl", sector: "Technology", years: "2025", engagement: "Project", scope: "Brand identity and website", logo: "variabl", approval: "approved" },
];

/** Rounded down to the nearest ten, so the claim is always supported by the list above. */
export const brandCount = `${Math.floor(brands.length / 10) * 10}+`;

const key = (value: string) => value.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const lookup = new Map(brands.flatMap((brand) => [brand.name, ...(brand.aka || [])].map((name) => [key(name), brand] as const)));

export const findBrand = (name: string) => lookup.get(key(name));
export const logoSize = (logo: string) => (logos as Record<string, { w: number; h: number; ink: number }>)[logo];
