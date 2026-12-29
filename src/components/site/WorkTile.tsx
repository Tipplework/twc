import { useRef } from "react";
import type { SiteProject } from "@/lib/cms/refresh";
import { gsap, useGSAP } from "@/lib/motion";
import { Go } from "./Transition";
import { Pic } from "./Pic";

export function WorkTile({ project, sizes = "(max-width: 760px) 100vw, 55vw", eager, heading: Heading = "h3" }: { project: SiteProject; sizes?: string; eager?: boolean; heading?: "h2" | "h3" }) {
  const root = useRef<HTMLAnchorElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".tile-media", { clipPath: "circle(12% at 50% 60%)" }, { clipPath: "circle(100% at 50% 60%)", duration: 1.2, ease: "power3.inOut", scrollTrigger: { trigger: root.current, start: "top 88%", once: true } });
      gsap.fromTo(".tile-media img", { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, { scope: root });
  return (
    <Go ref={root} to={`/project/${project.slug}`} className="tile">
      <span className="tile-media"><Pic name={project.coverImage || project.image} alt={project.study?.coverAlt || ""} sizes={sizes} focus={project.study?.focus} eager={eager} /></span>
      <Heading>{project.title}</Heading>
      <p>{project.study?.line || project.category}</p>
    </Go>
  );
}
