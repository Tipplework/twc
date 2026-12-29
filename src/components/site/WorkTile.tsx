import { useRef } from "react";
import type { SiteProject } from "@/lib/cms/refresh";
import { gsap, useGSAP } from "@/lib/motion";
import { Discs } from "./Discs";
import { Film } from "./Film";
import { Go } from "./Transition";
import { Pic } from "./Pic";

type Props = { project: SiteProject; sizes?: string; eager?: boolean; heading?: "h2" | "h3" };

export function WorkTile({ project, sizes = "(max-width: 760px) 100vw, 60vw", eager, heading: Heading = "h3" }: Props) {
  const root = useRef<HTMLAnchorElement>(null);
  const { study } = project;
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".tile-media > *", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, { scope: root });
  const alt = study?.coverAlt || "";
  return (
    <Go ref={root} to={`/project/${project.slug}`} className="tile">
      <span className="tile-media" style={{ background: study?.colour[0] }}>
        {study?.discs && project.coverIsNew ? <Discs /> : study?.film && project.coverIsNew ? <Film film={study.film} alt={alt} sizes={sizes} focus={study.focus} eager={eager} /> : <Pic name={project.coverImage || project.image} alt={alt} sizes={sizes} focus={study?.focus} eager={eager} />}
      </span>
      <Heading>{project.title}</Heading>
      <p>{study?.line || project.category}</p>
    </Go>
  );
}
