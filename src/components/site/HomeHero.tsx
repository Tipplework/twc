import { useEffect, useRef, useState } from "react";
import { caseStudies } from "@/data/caseStudies";
import { reel } from "@/data/reel";
import { gsap, reducedMotion, useGSAP } from "@/lib/motion";
import { workAlts } from "@/data/workAlts";
import { lightConnection, UPRIGHT } from "./Film";
import { Go } from "./Transition";
import { Pic } from "./Pic";
import type { Reel } from "./reelEngine";

/** False without a graphics chip too: drawing the reel on the processor would make the page stutter. */
const hasGraphics = () => {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const name = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl) && !/swiftshader|llvmpipe|basic render|software/i.test(name);
  } catch { return false; }
};

export function HomeHero({ headline, intro }: { headline: string[]; intro: string }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Reel | null>(null);
  const [index, setIndex] = useState(0);
  const [live, setLive] = useState(false);
  const [playing, setPlaying] = useState(true);
  const shot = reel[index];
  const study = caseStudies[shot.slug];

  useEffect(() => {
    if (reducedMotion() || lightConnection() || !hasGraphics()) return;
    let gone = false;
    // The still is already on screen, so the moving version can wait for a quiet moment.
    const timer = window.setTimeout(async () => {
      const { createReel } = await import("./reelEngine");
      if (gone || !canvas.current) return;
      engine.current = createReel({ canvas: canvas.current, shots: reel, pointer: window.matchMedia("(pointer: fine)").matches, onChange: setIndex, onReady: () => setLive(true) });
    }, 500);
    return () => { gone = true; window.clearTimeout(timer); engine.current?.destroy(); engine.current = null; };
  }, []);
  useEffect(() => engine.current?.setPlaying(playing), [playing, live]);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero h1 .line", { yPercent: 108, duration: 1.2, stagger: 0.1, delay: 0.1 });
      gsap.to(".hero-frame", { yPercent: 18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
  }, { scope: root });

  const show = (to: number, event: React.MouseEvent) => {
    if (!engine.current || !live) return setIndex(to);
    const box = root.current!.getBoundingClientRect();
    engine.current.advance(to, event.detail ? event.clientX - box.left : innerWidth / 2, event.detail ? event.clientY - box.top : innerHeight / 2);
  };
  const tap = (event: React.MouseEvent) => {
    if ((event.target as Element).closest("a, button") || window.getSelection()?.toString()) return;
    show((index + 1) % reel.length, event);
  };

  return (
    <section ref={root} className="hero" data-head="dark" onClick={tap}>
      <div className="hero-frame">
        <div className="hero-still">
          <picture>
            <source media={UPRIGHT} srcSet={`/work/${shot.tall}-640.webp`} />
            <Pic name={shot.still} alt={workAlts[shot.still]} eager />
          </picture>
        </div>
        <canvas ref={canvas} className={live ? "is-live" : ""} aria-hidden="true" />
      </div>
      <div className="hero-foot">
        <h1 aria-label={headline.join(" ")}>{headline.map((line) => <span className="mask" key={line} aria-hidden="true"><span className="line">{line}</span></span>)}</h1>
        <div className="hero-side">
          <p>{intro}</p>
          <div className="actions"><Go to="/work" className="button is-light">View our work</Go><Go to="/contact" className="button">Let’s talk</Go></div>
          <div className="hero-reel">
            <Go to={`/project/${shot.slug}`} className="hero-now"><b>{study.title}</b><span>{shot.what}</span></Go>
            <div role="group" aria-label="Choose a campaign">
              {reel.map((item, at) => <button key={item.slug} type="button" aria-label={`Show ${caseStudies[item.slug].title}`} aria-pressed={at === index} onClick={(event) => show(at, event)}><i className={`dot-${at % 3}`} /></button>)}
            </div>
            {live && <button type="button" className="hero-pause" onClick={() => setPlaying((value) => !value)}>{playing ? "Pause" : "Play"}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
