import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { capabilities, type Capability } from "@/data/capabilities";
import { useHomepageSection, useServices } from "@/lib/cms/usePublic";
import { copy, sectionVisible } from "@/lib/cms/refresh";
import { gsap, reducedMotion, useGSAP } from "@/lib/motion";
import { Pic } from "./Pic";

export function useCapabilities(): Capability[] {
  const edited = useServices();
  if (!edited) return capabilities;
  return edited.map((row, index) => ({ slug: row.slug, title: row.title, description: row.description, items: row.items.map((item) => item.name), image: capabilities[index % capabilities.length].image }));
}

export function CapabilityList() {
  const list = useCapabilities();
  const section = useHomepageSection("services");
  const root = useRef<HTMLElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [armed, setArmed] = useState(false);

  const { contextSafe } = useGSAP({ scope: root });
  const follow = contextSafe((event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    setArmed(true);
    const box = event.currentTarget.getBoundingClientRect();
    gsap.to(lens.current, { x: event.clientX - box.left, y: event.clientY - box.top, scale: 1, duration: 0.7, overwrite: "auto" });
  });
  const leave = contextSafe(() => gsap.to(lens.current, { scale: 0, duration: 0.4, ease: "power3.in", overwrite: "auto" }));

  if (!sectionVisible(section)) return null;
  return (
    <section ref={root} className="caps" data-head="dark">
      <div className="caps-head"><h2>{copy(section?.heading, "What we do")}</h2><p>{copy(section?.body, "One team across the whole job, so nothing gets lost between agencies.")}</p></div>
      <div className="caps-body" onPointerMove={follow} onPointerLeave={leave}>
        <ul>{list.map((item, index) => <li key={item.slug}><Link to={`/services#${item.slug}`} onPointerEnter={() => setCurrent(index)}>{item.title}</Link></li>)}</ul>
        <div ref={lens} className="caps-lens" aria-hidden="true">{armed && list.map((item, index) => <div key={item.slug} className={index === current ? "is-on" : ""}><Pic name={item.image} alt="" sizes="320px" /></div>)}</div>
      </div>
    </section>
  );
}
