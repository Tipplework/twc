import { brands, findBrand, logoSize, type Brand } from "@/data/brands";
import { caseStudies, workOrder, type CaseStudy } from "@/data/caseStudies";
import { projectData, type Project } from "@/lib/projectData";
import type { CmsClient, CmsSection, CmsSeo, CmsService, CmsTeamMember, CmsTestimonial, SiteSettings } from "@/lib/cms/public";

/**
 * The CMS was seeded from the 2025 site. For each field, the 2027 content
 * replaces the CMS value only while that value is still the original seed.
 * Anything edited in the admin since then wins.
 */
const replace = <T,>(value: T, seeds: Record<string, string>) =>
  typeof value === "string" && seeds[value] !== undefined ? (seeds[value] as unknown as T) : value;

const COPYRIGHT_SEED = "© 2025 Tipple Works Private Limited. All rights reserved.";

export function refreshSettings(settings: SiteSettings): SiteSettings {
  const copyright = `© ${Math.max(2027, new Date().getFullYear())} Tipple Works Private Limited. All rights reserved.`;
  const fixed = {
    ...settings,
    email: replace(settings.email, { "srishti.bhatia@tippeworks.com": "srishti.bhatia@tippleworks.com" }),
    instagram_contact: replace(settings.instagram_contact, { "https://instagram.com": settings.instagram }),
    copyright: replace(settings.copyright, { [COPYRIGHT_SEED]: copyright }),
    footer_copy: replace(settings.footer_copy, { [COPYRIGHT_SEED]: copyright }),
  };
  // The seed dialled a different number from the one printed on the page.
  if (fixed.phone_href === "tel:+919810035669") fixed.phone_href = `tel:${fixed.phone.replace(/[^+\d]/g, "")}`;
  return fixed;
}

const ROLES: Record<string, string> = {
  "Founder & CEO": "Founder & Director",
  "Co-Founder & Business Head": "Co-Founder & Director, Growth",
  "Co-Founder & Creative Head": "Co-Founder & Creative Director",
};
export const refreshTeam = (team: CmsTeamMember[]) => team.map((person) => ({ ...person, role: replace(person.role, ROLES) }));

/** Seeded sample quotes. None came from a client, so none are shown. */
const SAMPLE_AUTHORS = new Set(["Sarah Johnson", "Michael Chen", "Emma Rodriguez", "David Patel"]);
export const realTestimonials = (rows: CmsTestimonial[]) => rows.filter((row) => !SAMPLE_AUTHORS.has(row.author));

const SEED_SERVICES = new Map([
  ["Creative Design", "Brand identity, packaging design, and innovative spatial experiences that leave a lasting impression."],
  ["Social Media", "Captivating content creation, strategic planning, and seamless page management across all platforms."],
  ["Content Creation", "High-quality photos, engaging reels, and tailored content that resonates with your audience."],
  ["Digital Marketing", "Performance marketing, e-commerce development, and targeted ads strategies for maximum growth."],
  ["Event Services", "Captivating stage designs, seamless logistics, and immersive brand experiences for memorable events."],
  ["Hospitality Services", "Brand identities, visual design, and marketing strategies tailored for hospitality businesses."],
]);
export const servicesEdited = (rows: CmsService[]) =>
  rows.length !== SEED_SERVICES.size || rows.some((row) => SEED_SERVICES.get(row.title) !== row.description);

const SEED_COPY = new Set([
  "View Our Deck",
  "Our Clients",
  "We collaborate with innovative brands across various industries, helping them reach new heights with our creative solutions.",
  "What Clients Say",
  "Our Services",
  "We offer strategic marketing solutions that drive impact and growth for brands across industries.",
  "Selected Work",
  "We build bold brands with clarity, creativity, and cultural insight.",
  "Tipple Works Co. is a creative-led marketing agency built for ambitious brands. We’re passionate about storytelling, strategy, and design that doesn’t just look good—but delivers real results.",
  "From strategy and identity to campaigns and content—we believe in sharp thinking, clean execution, and working as an extension of your team to bring your brand to life.",
  "Our Philosophy",
  "How We Work",
  "Let’s build something unforgettable.",
  "Start your next project with Tipple Works Co. today.",
  "Get in Touch",
  "Join Our Team",
  "We’re always looking for talented, curious, and driven people to grow with us.",
  "Join Us",
  "Let's Create",
  "Ready to transform your brand? Get in touch with us.",
]);
/** CMS copy if someone has edited it, otherwise the 2027 wording. */
export const copy = (value: unknown, fresh: string) => (typeof value === "string" && value.trim() && !SEED_COPY.has(value) ? value : fresh);
export const sectionVisible = (section: CmsSection | null) => !section || section.visible !== false;

const SEED_TITLE = "Tipple Works Co. | Creative Marketing Agency";
const SEED_DESCRIPTIONS = new Set([
  "From strategy and identity to campaigns and content—we believe in sharp thinking, clean execution, and working as an extension of your team to bring your brand to life.",
  "We build bold brands with clarity, creativity, and cultural insight.",
  "Ready to transform your brand? Get in touch with us.",
  "Premium creative marketing agency offering brand identity, social media management, digital marketing, event services and more.",
  "Selected work by Tipple Works Co.",
]);
export function refreshSeo(row: CmsSeo): CmsSeo {
  return {
    ...row,
    title: row.title === SEED_TITLE || row.title === "Contact Us | Tipple Works Co." ? null : row.title,
    description: row.description && SEED_DESCRIPTIONS.has(row.description) ? null : row.description,
    canonical: row.canonical?.replace(/^https:\/\/tippleworks\.com/, "https://www.tippleworks.com") ?? null,
  };
}

export type SiteProject = Project & { study?: CaseStudy; coverImage?: string; coverIsNew: boolean; copyIsNew: boolean };

/** Case studies written after the CMS was filled. They have no CMS row, so the code supplies them. */
const newProjects: Project[] = workOrder.filter((slug) => !projectData.some((item) => item.slug === slug)).map((slug) => {
  const study = caseStudies[slug];
  return { slug, title: study.title, image: study.cover, category: study.sector, client: study.client, year: study.years, description: study.overview };
});
export const localProjects = [...projectData, ...newProjects];

/** The CMS decides which of its own projects are public. New case studies are added to them, never replaced by them. */
export function withNewProjects(rows: Project[]) {
  const known = new Set(rows.map((row) => row.slug));
  return [...rows, ...newProjects.filter((project) => !known.has(project.slug))];
}

export function refreshProject(project: Project): SiteProject {
  const seed = localProjects.find((item) => item.slug === project.slug);
  const study = caseStudies[project.slug];
  if (!seed || !study) return { ...project, coverImage: project.image, coverIsNew: false, copyIsNew: false };
  const copyIsNew = project.description === seed.description;
  const coverIsNew = project.image === seed.image;
  return {
    ...project,
    study,
    copyIsNew,
    coverIsNew,
    coverImage: coverIsNew ? study.cover : project.image,
    title: project.title === seed.title ? study.title : project.title,
    client: project.client === seed.client ? findBrand(seed.client ?? "")?.name ?? project.client : project.client,
    description: copyIsNew ? study.overview : project.description,
    year: project.year === seed.year ? study.years : project.year,
    category: project.category === seed.category ? study.sector : project.category,
    seoTitle: !project.seoTitle || project.seoTitle === `${seed.title} | Tipple Works Co.` ? `${study.title} | Tipple Works Co.` : project.seoTitle,
    seoDescription: !project.seoDescription || copyIsNew ? `${study.line}. ${study.scope.slice(0, 3).join(", ")} by TWC.` : project.seoDescription,
  };
}

export const isSeedGallery = (project: Project) => {
  const seed = localProjects.find((item) => item.slug === project.slug);
  const src = (list?: Project["gallery"]) => (list || []).map((item) => (typeof item === "string" ? item : item.src)).join("|");
  return Boolean(seed) && src(project.gallery) === src(seed?.gallery);
};

export type WallClient = { id: string; name: string; sector: string; href: string | null; logo?: { src: string; w: number; h: number; ink: number }; image?: string; brand?: Brand };

const wallBrand = (brand: Brand): WallClient => ({
  id: brand.id, name: brand.name, sector: brand.sector, brand,
  href: brand.caseStudy ? `/project/${brand.caseStudy}` : null,
  logo: brand.logo && { src: `/clients/${brand.logo}.webp`, ...logoSize(brand.logo) },
});

/** Brands the CMS was filled with in 2025. Only these can be hidden by unpublishing them in the admin. */
const CMS_BRANDS = new Set(["sula", "paul-and-mike", "sulafest", "zomato", "forbes", "provogue", "rasa", "sprig", "the-source", "york", "naar", "beyond", "dsg", "space", "estate-monkeys", "momo-land", "buns-and-slices", "matero", "zealo", "vliv", "copper-grillhouse", "british-brewing", "elaan", "shakacan", "kiddopia"]);

/**
 * The brand registry is the portfolio. The CMS can hide one of its own brands,
 * replace a logo, link a project or add a client, but its older, shorter list
 * never removes a brand it has not heard of.
 */
export function buildWall(rows: CmsClient[] | null): WallClient[] {
  if (!rows?.length) return brands.map(wallBrand);
  const listed = new Map(rows.map((row) => [findBrand(row.name)?.id ?? `cms-${row.id}`, row]));
  const known = brands.filter((brand) => listed.has(brand.id) || !CMS_BRANDS.has(brand.id)).map((brand) => {
    const base = wallBrand(brand);
    const row = listed.get(brand.id);
    if (!row) return base;
    const uploaded = row.image && !row.image.startsWith("/lovable-uploads/");
    return { ...base, href: row.slug ? `/project/${row.slug}` : base.href, ...(uploaded ? { logo: undefined, image: row.image } : {}) };
  });
  const added = rows.filter((row) => !findBrand(row.name)).map((row) => ({ id: `cms-${row.id}`, name: row.name, sector: row.category, href: row.slug ? `/project/${row.slug}` : null, image: row.image }));
  return [...known, ...added];
}
