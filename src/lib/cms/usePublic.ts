import { useEffect, useMemo, useState } from "react";
import seoDefaults from "@/data/seo.json";
import { buildWall, localProjects, realTestimonials, refreshProject, refreshSeo, refreshSettings, refreshTeam, servicesEdited, withNewProjects } from "@/lib/cms/refresh";
import type { Project } from "@/lib/projectData";
import {
  getClients,
  getFeaturedProjects,
  getHomepageSections,
  getNavLinks,
  getPage,
  getPageSeo,
  getPreviewProject,
  getProjects,
  getServices,
  getSiteSettings,
  getTeam,
  getTestimonials,
  type CmsClient,
  type CmsNavLink,
  type CmsPage,
  type CmsSection,
  type CmsService,
  type CmsTeamMember,
  type CmsTestimonial,
  type SiteSettings,
} from "@/lib/cms/public";

function useAsync<T>(load: () => Promise<T | null | undefined>) {
  const [value, setValue] = useState<T | null>(null);
  useEffect(() => {
    let live = true;
    load().then((next) => {
      if (live && next) setValue(next);
    });
    return () => {
      live = false;
    };
  }, [load]);
  return value;
}

export function useProjects(fallback: Project[] = localProjects) {
  const [projects, setProjects] = useState(fallback);
  useEffect(() => {
    let live = true;
    getProjects().then((rows) => {
      if (live && rows?.length) setProjects(withNewProjects(rows));
    });
    return () => {
      live = false;
    };
  }, []);
  return useMemo(() => projects.map(refreshProject), [projects]);
}

const SEED_FEATURED = "sula-fest,zomato,provogue,paul-and-mike,forbes-w-power,sula-vineyards";

/** Slugs chosen in the admin, or null while the featured list is still the original seed. */
export function useFeaturedOverride() {
  const [slugs, setSlugs] = useState<string[] | null>(null);
  useEffect(() => {
    let live = true;
    getFeaturedProjects().then((rows) => {
      const next = rows?.map((row) => row.slug) || [];
      if (live && next.length && next.join() !== SEED_FEATURED) setSlugs(next);
    });
    return () => {
      live = false;
    };
  }, []);
  return slugs;
}

export function useProject(slug: string | undefined, preview: boolean) {
  const local = localProjects.find((item) => item.slug === slug);
  const localNext = local
    ? localProjects[(localProjects.findIndex((item) => item.slug === local.slug) + 1) % localProjects.length]
    : undefined;
  const [project, setProject] = useState(local);
  const [next, setNext] = useState(localNext);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let live = true;
    setProject(localProjects.find((item) => item.slug === slug));
    setMissing(false);
    (async () => {
      if (preview && slug) {
        const draft = await getPreviewProject(slug);
        if (!live) return;
        if (draft) setProject(draft);
      }
      const cms = await getProjects();
      if (!live || !cms) return;
      const rows = withNewProjects(cms);
      const published = rows.find((item) => item.slug === slug);
      if (!preview && !published) setMissing(true);
      if (!preview && published) setProject(published);
      const index = rows.findIndex((item) => item.slug === (published?.slug || slug));
      if (index >= 0) setNext(rows[(index + 1) % rows.length]);
    })();
    return () => {
      live = false;
    };
  }, [slug, preview]);

  return {
    project: useMemo(() => project && refreshProject(project), [project]),
    next: useMemo(() => next && refreshProject(next), [next]),
    missing,
  };
}

export function useClientWall() {
  const rows = useAsync(getClients) as CmsClient[] | null;
  return useMemo(() => buildWall(rows), [rows]);
}

export function useTestimonials() {
  const rows = useAsync(getTestimonials) as CmsTestimonial[] | null;
  return useMemo(() => realTestimonials(rows || []), [rows]);
}

/** Services from the admin, or null while they are still the original seed. */
export function useServices() {
  const [services, setServices] = useState<CmsService[] | null>(null);
  useEffect(() => {
    let live = true;
    getServices().then((rows) => {
      if (live && rows?.length && servicesEdited(rows)) setServices(rows);
    });
    return () => {
      live = false;
    };
  }, []);
  return services;
}

export function useTeam(fallback: CmsTeamMember[]) {
  const team = useAsync(getTeam) ?? fallback;
  return useMemo(() => refreshTeam(team), [team]);
}

export function useSiteSettings(fallback: SiteSettings) {
  const settings = useAsync(getSiteSettings) ?? fallback;
  return useMemo(() => refreshSettings(settings), [settings]);
}

export function useNav(placement: "header" | "footer" | "legal", fallback: CmsNavLink[]) {
  const [links, setLinks] = useState(fallback);
  useEffect(() => {
    let live = true;
    getNavLinks(placement).then((rows) => {
      if (live && rows?.length) setLinks(rows);
    });
    return () => {
      live = false;
    };
  }, [placement]);
  return links;
}

export function usePage(path: string): CmsPage | null {
  const [page, setPage] = useState<CmsPage | null>(null);
  useEffect(() => {
    let live = true;
    getPage(path).then((row) => {
      if (live && row) setPage(row);
    });
    return () => {
      live = false;
    };
  }, [path]);
  return page;
}

export function useHomepageSection(key: string): CmsSection | null {
  const [section, setSection] = useState<CmsSection | null>(null);
  useEffect(() => {
    let live = true;
    getHomepageSections().then((rows) => {
      const match = rows?.find((item) => item.section_key === key) || null;
      if (live && match) setSection(match);
    });
    return () => {
      live = false;
    };
  }, [key]);
  return section;
}

type Seo = { title: string; description: string; canonical: string; image?: string | null; indexable?: boolean };

export function applySeo({ title, description, canonical, image, indexable = true }: Seo) {
  document.title = title;
  setMeta("description", description);
  setMeta("og:title", title, true);
  setMeta("og:description", description, true);
  setMeta("og:url", canonical, true);
  setMeta("twitter:title", title);
  setMeta("twitter:description", description);
  const picture = new URL(image || seoDefaults.image, seoDefaults.origin).href;
  setMeta("og:image", picture, true);
  setMeta("twitter:image", picture);
  setMeta("robots", indexable ? "index,follow" : "noindex,nofollow");
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = canonical;
}

export function usePageSeo(path: keyof typeof seoDefaults.pages) {
  useEffect(() => {
    let live = true;
    const base = { ...seoDefaults.pages[path], canonical: seoDefaults.origin + path };
    applySeo(base);
    getPageSeo(path).then((found) => {
      if (!live || !found) return;
      const row = refreshSeo(found);
      applySeo({
        title: row.title || base.title,
        description: row.description || base.description,
        canonical: row.canonical || base.canonical,
        image: row.og_image,
        indexable: row.indexable,
      });
    });
    return () => {
      live = false;
    };
  }, [path]);
}

function setMeta(name: string, content: string | null, property = false) {
  if (!content) return;
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    if (property) tag.setAttribute("property", name);
    else tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.content = content;
}
