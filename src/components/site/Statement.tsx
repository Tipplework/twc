import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion";
import { Film } from "./Film";
import { Pic } from "./Pic";

export function Statement() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".state-disc", { xPercent: (index) => [72, 0, -72][index], scale: 0.6, ease: "none", scrollTrigger: { trigger: root.current, start: "top 80%", end: "top 10%", scrub: 0.5 } });
    });
  }, { scope: root });
  return (
    <section ref={root} className="state paper" data-head="light">
      <h2>We’re an independent agency, and your extended marketing team.</h2>
      <div className="state-discs" aria-hidden="true">
        <span className="state-disc dot-0"><Pic name="bhut-skull" alt="" sizes="34vw" /></span>
        <span className="state-disc dot-1"><Film film="shaze-lion" alt="" sizes="34vw" focus="50% 25%" /></span>
        <span className="state-disc dot-2"><Pic name="pm-velvet" alt="" sizes="34vw" focus="50% 20%" /></span>
      </div>
      <p>Tipple Works Co. brings strategy, design, content, media and events into one room. You get people who learn your business, argue with you about it, and then make the thing.</p>
    </section>
  );
}
