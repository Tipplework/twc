import { useRef, type FocusEvent, type ReactNode } from "react";
import type { SiteProject } from "@/lib/cms/refresh";
import { gsap, useGSAP } from "@/lib/motion";
import { Discs } from "./Discs";
import { Film } from "./Film";
import { Go } from "./Transition";
import { Pic } from "./Pic";

function Words({ project, children }: { project: SiteProject; children?: ReactNode }) {
  return (
    <div className="scene-words">
      <h3>{project.title}</h3>
      <p>{project.study?.line || project.category}.</p>
      <Go to={`/project/${project.slug}`} className="button" aria-label={`See the work for ${project.title}`}>See the work</Go>
      {children}
    </div>
  );
}

/** One layout per campaign, built from its own artwork. Anything else gets the full-bleed layout at the end. */
const LAYOUTS: Record<string, { tone: "dark" | "light"; art: ReactNode }> = {
  "game-on": { tone: "dark", art: (
    <div className="go-strips">
      <div data-rise="18"><Pic name="go-net" alt="Yellow poster of a Game On bottle bursting through a net, with the words Make your move" sizes="(max-width: 760px) 60vw, 45vw" focus="100% 0%" /></div>
      <div data-rise="0"><Film film="game-on-tall" alt="The Game On launch film" sizes="(max-width: 760px) 100vw, 34vw" /></div>
      <div data-rise="30"><Pic name="go-seats" alt="A Game On Red bottle on red stadium seats" sizes="(max-width: 760px) 50vw, 34vw" focus="50% 70%" /></div>
    </div>
  ) },
  "sula-fest": { tone: "dark", art: (<>
    <div className="scene-bleed" data-drift><Pic name="fest-canopy" alt="Festival guests under rows of coloured fabric at SulaFest" focus="50% 60%" /></div>
    <div className="fest-balloon" data-float><Pic name="fest-balloon" alt="The SulaFest 2027 balloon, drawn as a heart of vines, vinyl and speakers" sizes="(max-width: 760px) 80vw, 48vw" /></div>
  </>) },
  shaze: { tone: "light", art: <div className="shaze-lion" data-swell><Film film="shaze-lion" alt="A silver Shazé lion on an orange column" sizes="(max-width: 760px) 100vw, 60vw" focus="50% 40%" /></div> },
  "paul-and-mike": { tone: "dark", art: (<>
    <div className="pm-flat"><Pic name="pm-dieline" alt="Flat artwork for the Christmas Wonder Bar pack" sizes="(max-width: 760px) 100vw, 60vw" /></div>
    <div className="pm-made" data-open><Pic name="pm-candle" alt="The finished pack and chocolate bar by candlelight" sizes="(max-width: 760px) 100vw, 60vw" focus="38% 50%" /></div>
  </>) },
  "k-hospitality": { tone: "light", art: <Discs /> },
  provogue: { tone: "light", art: <div className="scene-bleed is-pan" data-pan><Pic name="provogue-desert" alt="A row of Provogue suitcases crossing red desert rock" sizes="(max-width: 760px) 320vw, 120vw" /></div> },
};

/** Tabbing to a covered scene scrolls back to where it is fully on screen. */
const bringIntoView = (event: FocusEvent<HTMLDivElement>) => {
  if (!event.target.matches(":focus-visible")) return;
  window.scrollTo({ top: event.currentTarget.getBoundingClientRect().top + scrollY + innerHeight * 0.1, behavior: "instant" });
};

/** Full-screen campaigns. Each one stays put while the next slides over it. */
export function Scenes({ projects }: { projects: SiteProject[] }) {
  const root = useRef<HTMLElement>(null);
  const key = projects.map((project) => project.slug).join();

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".scene", root.current).forEach((scene) => {
        const enter = { trigger: scene, start: "top bottom", end: "top top", scrub: true };
        const all = { trigger: scene, start: "top bottom", end: "bottom top", scrub: true };
        const find = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-${name}]`, scene);
        find("rise").forEach((el) => gsap.from(el, { yPercent: Number(el.dataset.rise), ease: "none", scrollTrigger: enter }));
        find("drift").forEach((el) => gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: all }));
        find("float").forEach((el) => gsap.fromTo(el, { yPercent: 75, rotation: -5 }, { yPercent: -22, rotation: 4, ease: "none", scrollTrigger: all }));
        find("swell").forEach((el) => gsap.fromTo(el, { scale: 0.45 }, { scale: 1, ease: "none", scrollTrigger: enter }));
        find("roll").forEach((el) => gsap.from(el, { xPercent: Number(el.dataset.roll) * -92, ease: "none", scrollTrigger: { ...enter, start: "top 70%" } }));
        find("open").forEach((el) => gsap.fromTo(el, { "--cut": 100 }, { "--cut": 0, ease: "none", scrollTrigger: { ...enter, start: "top 60%", end: "top -35%" } }));
        find("pan").forEach((el) => gsap.fromTo(el.firstElementChild, { x: 0 }, { x: () => -Math.max(0, (el.firstElementChild as HTMLElement).offsetWidth - innerWidth), ease: "none", scrollTrigger: all }));
      });
    });
  }, { scope: root, dependencies: [key], revertOnUpdate: true });

  return (
    <section ref={root} className="scenes" id="featured" aria-label="Selected work">
      <h2 className="sr-only">Selected work</h2>
      {projects.map((project) => {
        const layout = LAYOUTS[project.slug];
        return (
          <div className="scene-hold" key={project.slug} onFocus={bringIntoView}>
            <article className={`scene scene-${layout ? project.slug : "plain"}`} data-head={layout?.tone ?? "dark"}>
              {layout?.art ?? <div className="scene-bleed" data-drift><Pic name={project.coverImage || project.image} alt={project.study?.coverAlt || project.title} focus={project.study?.focus} /></div>}
              <Words project={project} />
            </article>
          </div>
        );
      })}
    </section>
  );
}
