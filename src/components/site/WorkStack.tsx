import { useEffect, useRef, useState } from "react";
import type { SiteProject } from "@/lib/cms/refresh";
import { gsap, reducedMotion, ScrollTrigger, smooth, useGSAP } from "@/lib/motion";
import { Go } from "./Transition";
import { Pic } from "./Pic";

const ORIGINS = ["86% 82%", "14% 24%", "50% 108%", "92% 12%", "8% 88%"];
/** Screens of scrolling per project: one to open it, the rest to look at it. */
const PACE = 1.35;
const LAYOUTS = ["is-bleed", "is-bleed is-top", "is-split", "is-bleed is-right"];

/** Full-screen projects. Each opens over the last through a widening circle. */
export function WorkStack({ projects }: { projects: SiteProject[] }) {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(reducedMotion);
  const key = projects.map((project) => project.slug).join();

  // The panels sit behind the hero, so the browser would fetch their images at once.
  // Hold them until the visitor moves or the hero has had time to load.
  useEffect(() => {
    if (ready) return;
    const start = () => setReady(true);
    const events = ["scroll", "pointermove", "touchstart", "keydown"];
    events.forEach((name) => window.addEventListener(name, start, { once: true, passive: true }));
    const timer = window.setTimeout(start, 5000);
    return () => { window.clearTimeout(timer); events.forEach((name) => window.removeEventListener(name, start)); };
  }, [ready]);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".panel", root.current);
      const timeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "stack", trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.4 } });
      panels.forEach((panel, order) => {
        const index = order * PACE;
        const at = ORIGINS[order % ORIGINS.length];
        const closed = { clipPath: `circle(0% at ${at})` };
        const open = { clipPath: `circle(150% at ${at})` };
        const flash = panel.previousElementSibling;
        timeline.set([flash, panel], { visibility: "visible" }, index)
          .fromTo(flash, closed, { ...open, duration: 0.6, ease: "power1.in" }, index)
          .fromTo(panel, closed, { ...open, duration: 0.62, ease: "power1.in" }, index + 0.07)
          .fromTo(panel.querySelector(".panel-media"), { scale: 1.18 }, { scale: 1, duration: PACE }, index)
          .fromTo(panel.querySelectorAll(".rise"), { yPercent: 115 }, { yPercent: 0, duration: 0.25, stagger: 0.05, ease: "power2.out" }, index + 0.45);
        const inset = panel.querySelector(".panel-inset");
        if (inset) timeline.fromTo(inset, { y: () => innerHeight * 0.35 }, { y: 0, duration: 0.55, ease: "power2.out" }, index + 0.35);
      });
      timeline.to({}, { duration: 0.25 }, panels.length * PACE);
    });
  }, { scope: root, dependencies: [key], revertOnUpdate: true });

  const reveal = (index: number) => {
    const trigger = ScrollTrigger.getById("stack");
    if (!trigger) return;
    const y = trigger.start + ((trigger.end - trigger.start) * (index * PACE + 1)) / (projects.length * PACE + 0.25);
    if (Math.abs(window.scrollY - y) < innerHeight * 0.45) return;
    if (smooth.current) smooth.current.scrollTo(y, { immediate: true });
    else window.scrollTo(0, y);
  };

  return (
    <section ref={root} className="stack" data-head="dark" aria-label="Featured work" style={{ "--panels": projects.length } as React.CSSProperties}>
      <div className="stack-stage">
        {projects.map((project, index) => (
          <div key={project.slug} className="contents">
            <i className={`panel-flash dot-${index % 3}`} aria-hidden="true" />
            <article className={`panel ${LAYOUTS[index % LAYOUTS.length]}`} onFocus={(event) => { if (event.target.matches(":focus-visible")) reveal(index); }}>
              <div className="panel-media">{ready && <Pic name={project.coverImage || project.image} alt={project.study?.coverAlt || project.title} focus={project.study?.focus} />}</div>
              {project.study?.inset && project.coverIsNew && <div className="panel-inset" aria-hidden="true">{ready && <Pic name={project.study.inset} alt="" sizes="(max-width: 760px) 38vw, 24vw" />}</div>}
              <div className="panel-text">
                <h2 className="mask"><span className="rise">{project.title}</span></h2>
                <div className="mask"><p className="rise">{project.study ? `${project.study.line}.` : project.category}</p></div>
                <Go to={`/project/${project.slug}`} className="button is-light">See {project.title}</Go>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
