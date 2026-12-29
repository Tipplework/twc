import { brands } from "@/data/brands";

/** Equal visual weight: same area for every mark, eased by how solid its ink is. Returns a share of the space. */
export const logoWidth = ({ w, h, ink }: { w: number; h: number; ink: number }) =>
  Math.min(74, Math.max(26, 37 * Math.sqrt(w / h) * Math.pow(0.42 / Math.max(ink, 0.15), 0.22)));

/** The logo that belongs to a project page. */
export function clientLogo(slug: string) {
  const owned = brands.filter((brand) => brand.caseStudy === slug && brand.logo);
  // The wine label shares its mark with the resort.
  if (slug === "thesourcewines") return "the-source" as const;
  return (owned.find((brand) => brand.id === slug) ?? owned[0])?.logo;
}
