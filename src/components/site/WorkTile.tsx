import type { PointerEvent } from "react";
import { brands, logoSize } from "@/data/brands";
import { logoInCover, tilePhotos } from "@/data/caseStudies";
import type { SiteProject } from "@/lib/cms/refresh";
import { logoWidth } from "./logo";
import { Pic } from "./Pic";
import { Go } from "./Transition";

type Props = { project: SiteProject; eager?: boolean; heading?: "h2" | "h3"; caption?: boolean };

/** Where the pointer entered, so the circle opens from there. */
const aim = (event: PointerEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
};

function clientLogo(slug: string) {
  const owned = brands.filter((brand) => brand.caseStudy === slug && brand.logo);
  // The wine label shares its mark with the resort.
  if (slug === "thesourcewines") return "the-source" as const;
  return (owned.find((brand) => brand.id === slug) ?? owned[0])?.logo;
}

/** A client's logo over their work. A circle opens on hover to show the photo clean. */
export function WorkTile({ project, eager, heading: Heading = "h3", caption = true }: Props) {
  const photo = project.coverIsNew ? tilePhotos[project.slug] : undefined;
  // Covers uploaded in the admin already include the logo.
  const finished = !project.coverIsNew || logoInCover.has(project.slug);
  const logo = clientLogo(project.slug);
  const size = logo && logoSize(logo);
  return (
    <Go to={`/project/${project.slug}`} className={`tile${finished ? " is-finished" : ""}`}>
      <span className="tile-media" onPointerEnter={aim}>
        <Pic name={photo?.image || project.coverImage || project.image} alt="" sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 34vw" focus={photo?.focus ?? (photo ? undefined : project.study?.focus)} eager={eager} />
        {!finished && <span className="tile-veil" style={photo?.dim ? { background: `rgb(0 0 0 / ${photo.dim})` } : undefined} aria-hidden="true" />}
        {!finished && (logo && size
          ? <img className="tile-logo" src={`/clients/${logo}.webp`} width={size.w} height={size.h} alt="" style={{ width: `${logoWidth(size) * 0.86}%` }} />
          : <span className="tile-logo tile-name" aria-hidden="true">{project.title}</span>)}
      </span>
      <Heading className={caption ? undefined : "sr-only"}>{project.title}</Heading>
      {caption && <p>{project.category}</p>}
    </Go>
  );
}
