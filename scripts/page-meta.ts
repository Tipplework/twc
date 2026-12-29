import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { caseStudies, tilePhotos, workOrder } from "../src/data/caseStudies";
import { reel } from "../src/data/reel";
import media from "../src/data/media.json";
import seo from "../src/data/seo.json";

type Page = { title: string; description: string; image: string; preload?: string };
type Media = Record<string, { s: number[] }>;

const esc = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function tags(route: string, page: Page) {
  const url = seo.origin + route;
  const image = seo.origin + page.image;
  return [
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    page.preload || "",
  ].filter(Boolean).join("\n    ");
}

const preload = (name: string, sizes = "100vw") => {
  const set = (media as Media)[name].s.map((width) => `/work/${name}-${width}.webp ${width}w`).join(", ");
  return `<link rel="preload" as="image" fetchpriority="high" imagesrcset="${set}" imagesizes="${sizes}" />`;
};

/**
 * Link previews and some crawlers do not run JavaScript, so every public route
 * gets its own HTML file with the right title, description and image, plus a sitemap.
 */
export function pageMeta(): Plugin {
  let dist = path.resolve("dist");
  return {
    name: "twc-page-meta",
    apply: "build",
    configResolved(config) { dist = path.resolve(config.root, config.build.outDir); },
    closeBundle() {
      const shell = fs.readFileSync(path.join(dist, "index.html"), "utf8");
      const pages: Record<string, Page> = {};
      for (const [route, page] of Object.entries(seo.pages)) pages[route] = { ...page, image: seo.image };
      pages["/"].preload = preload(reel[0].still).replace("<link ", '<link media="(min-aspect-ratio: 4/5)" ') + `\n    <link rel="preload" as="image" fetchpriority="high" media="(max-aspect-ratio: 4/5)" href="/work/${reel[0].tall}-640.webp" />`;
      pages["/work"].preload = preload(tilePhotos[workOrder[0]].image, "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 34vw");
      for (const slug of workOrder) {
        const study = caseStudies[slug];
        pages[`/project/${slug}`] = {
          title: `${study.title} | Tipple Works Co.`,
          description: `${study.line}. ${study.scope.slice(0, 3).join(", ")} by TWC.`,
          image: seo.image,
          preload: study.discs ? undefined : study.pair ? preload(study.cover, "50vw") : !study.film ? preload(study.cover)
            : preload(study.cover).replace("<link ", '<link media="(min-aspect-ratio: 4/5)" ') + `\n    <link rel="preload" as="image" fetchpriority="high" media="(max-aspect-ratio: 4/5)" href="/work/${study.cover}-tall-640.webp" />`,
        };
      }
      for (const [route, page] of Object.entries(pages)) {
        const html = shell.replace(/<title>.*?<\/title>/, `<title>${esc(page.title)}</title>`).replace("<!--page-meta-->", tags(route, page));
        const file = path.join(dist, route, "index.html");
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      }
      const urls = Object.keys(pages).map((route) => `  <url><loc>${seo.origin}${route}</loc></url>`).join("\n");
      fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
}
