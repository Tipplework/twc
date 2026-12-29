import { useEffect, useRef, useState } from "react";
import { caseStudies } from "@/data/caseStudies";
import { gsap, reducedMotion, useGSAP } from "@/lib/motion";
import { Go } from "./Transition";
import { Pic } from "./Pic";

type Shot = { image: string; slug: string; focus?: string };
const LEFT: Shot[] = [
  { image: "provogue-yellow", slug: "provogue", focus: "50% 70%" },
  { image: "paulmike-kunafa", slug: "paul-and-mike", focus: "50% 80%" },
  { image: "sula-cans", slug: "sula-vineyards" },
  { image: "space-craze", slug: "space" },
];
const RIGHT: Shot[] = [
  { image: "sula-bottles", slug: "sula-vineyards", focus: "50% 60%" },
  { image: "estate-pouch", slug: "estate-monkeys" },
  { image: "sprig-cake", slug: "sprig" },
  { image: "paulmike-tree", slug: "paul-and-mike" },
];

/** Skip the extra reel images when the visitor is saving data or on a slow line. */
const lightConnection = () => {
  const link = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(link?.saveData || (link?.effectiveType && link.effectiveType !== "4g"));
};

function Lens({ side, shots, active, full }: { side: "left" | "right"; shots: Shot[]; active: number; full: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const before = useRef(0);
  useGSAP(() => {
    const frames = gsap.utils.toArray<HTMLElement>(".shot", root.current);
    if (before.current === active || !frames[active]) return;
    const at = side === "left" ? "0% 100%" : "100% 0%";
    gsap.set(frames, { zIndex: 0 });
    gsap.set(frames[before.current], { zIndex: 1 });
    gsap.set(frames[active], { zIndex: 3 });
    gsap.timeline({ defaults: { duration: 1.05, ease: "power3.inOut" } })
      .fromTo(".flash", { clipPath: `circle(0% at ${at})` }, { clipPath: `circle(145% at ${at})` })
      .fromTo(frames[active], { clipPath: `circle(0% at ${at})` }, { clipPath: `circle(145% at ${at})` }, 0.16);
    before.current = active;
  }, { dependencies: [active], scope: root });
  return (
    <div ref={root} className={`lens lens-${side}`}>
      <i className="flash" />
      {(full ? shots : shots.slice(0, 1)).map((shot, index) => (
        <div className="shot" key={shot.image} style={{ zIndex: index === 0 ? 1 : 0 }}><Pic name={shot.image} alt="" sizes="(max-aspect-ratio: 4/5) 64vw, 39vw" eager={index === 0} focus={shot.focus} /></div>
      ))}
    </div>
  );
}

export function HomeHero({ headline, circles }: { headline: string[]; circles: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    if (reducedMotion() || lightConnection()) return;
    const start = () => { setCanPlay(true); setPlaying(true); };
    const timer = window.setTimeout(start, 2600);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => { if (!document.hidden && window.scrollY < innerHeight * 0.4) setStep((value) => value + 1); }, 2400);
    return () => window.clearInterval(timer);
  }, [playing]);

  const left = Math.ceil(step / 2) % LEFT.length;
  const right = Math.floor(step / 2) % RIGHT.length;

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline()
        .fromTo(".hero-stage", { "--open": 0.3 }, { "--open": 1, duration: 1.3, ease: "power3.inOut" }, 0)
        .from(".hero h1 .line", { yPercent: 105, duration: 1.1, stagger: 0.1 }, 0.55)
        .from(".hero-side", { opacity: 0, duration: 0.8, ease: "power1.out" }, 1);
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${innerHeight * 1.2}`, scrub: 0.5, invalidateOnRefresh: true } })
        .to(".hero-stage", { "--grow": 1, duration: 0.75, ease: "power2.inOut" }, 0)
        .to(".hero h1", { yPercent: -60, autoAlpha: 0, duration: 0.3 }, 0.05)
        .to(".hero-foot", { autoAlpha: 0, duration: 0.18 }, 0)
        .fromTo(".hero-feature", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.66)
        .fromTo(".hero-feature .rise", { yPercent: 110 }, { yPercent: 0, duration: 0.24, stagger: 0.04, ease: "power2.out" }, 0.66);
    });
  }, { scope: root });

  const names = [LEFT[left].slug, "sula-fest", RIGHT[right].slug];
  const fest = caseStudies["sula-fest"];

  return (
    <section ref={root} className="hero" data-head="dark">
      <div className="hero-stage">
        {circles && <Lens side="left" shots={LEFT} active={left} full={canPlay} />}
        <div className="lens-mid"><Pic name="sulafest-crowd" alt={fest.coverAlt} eager focus="50% 78%" /></div>
        {circles && <Lens side="right" shots={RIGHT} active={right} full={canPlay} />}
        <div className="hero-foot">
          <h1 aria-label={headline.join(" ")}>{headline.map((line) => <span className="mask" key={line} aria-hidden="true"><span className="line">{line}</span></span>)}</h1>
          <div className="hero-side">
            <p className="hero-pitch">Your extended marketing team.</p>
            <div className="actions"><Go to="/work" className="button is-light">View our work</Go><Go to="/contact" className="button">Let’s talk</Go></div>
            <div className="reel">
              <div className="reel-head"><strong>2027 reel</strong>{canPlay && <button type="button" onClick={() => setPlaying((value) => !value)}>{playing ? "Pause" : "Play"}</button>}</div>
              <ul>{names.map((slug, index) => <li key={index}><Go to={`/project/${slug}`}><i className={`dot dot-${index}`} aria-hidden="true" />{caseStudies[slug].title}</Go></li>)}</ul>
            </div>
          </div>
        </div>
        <div className="hero-feature panel-text">
          <h2 className="mask"><span className="rise">{fest.title}</span></h2>
          <div className="mask"><p className="rise">{fest.line}.</p></div>
          <Go to="/project/sula-fest" className="button is-light">See SulaFest</Go>
        </div>
      </div>
    </section>
  );
}
