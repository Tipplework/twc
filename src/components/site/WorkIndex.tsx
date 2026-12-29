import { useRef, useState } from "react";
import type { SiteProject } from "@/lib/cms/refresh";
import { gsap, reducedMotion, useGSAP } from "@/lib/motion";
import { Go } from "./Transition";
import { Pic } from "./Pic";

/** Every other project as one block of type. Pointing at a name opens its work in a circle beside the pointer. */
export function WorkIndex({ projects }: { projects: SiteProject[] }) {
  const root = useRef<HTMLElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [armed, setArmed] = useState(false);
  const { contextSafe } = useGSAP({ scope: root });

  const follow = contextSafe((event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    setArmed(true);
    const box = root.current!.getBoundingClientRect();
    gsap.to(lens.current, { x: event.clientX - box.left, y: event.clientY - box.top, scale: 1, rotation: gsap.utils.clamp(-14, 14, event.movementX * 0.7), duration: 0.8, overwrite: "auto" });
  });
  const leave = contextSafe(() => gsap.to(lens.current, { scale: 0, duration: 0.4, ease: "power3.in", overwrite: "auto" }));

  return (
    <section ref={root} className="index paper" data-head="light">
      <h2>More work</h2>
      <ul onPointerMove={follow} onPointerLeave={leave}>
        {projects.map((project, index) => (
          <li key={project.slug}>
            <Go to={`/project/${project.slug}`} onPointerEnter={() => setCurrent(index)} onFocus={() => setCurrent(index)}>
              <span className="index-thumb"><Pic name={project.coverImage || project.image} alt="" sizes="20vw" focus={project.study?.focus} /></span>
              <strong>{project.title}</strong><span className="index-kind">{project.category}</span>
            </Go>
          </li>
        ))}
      </ul>
      <div ref={lens} className="index-lens" aria-hidden="true">
        {armed && projects.map((project, index) => <div key={project.slug} className={index === current ? "is-on" : ""}><Pic name={project.coverImage || project.image} alt="" sizes="30vw" focus={project.study?.focus} /></div>)}
      </div>
      <Go to="/work" className="button">See all work</Go>
    </section>
  );
}
