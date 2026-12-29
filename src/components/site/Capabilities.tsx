import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { capabilities, GROUPS, type Capability } from "@/data/capabilities";
import { useHomepageSection, useServices } from "@/lib/cms/usePublic";
import { copy, sectionVisible } from "@/lib/cms/refresh";
import { gsap, useGSAP } from "@/lib/motion";

export function useCapabilities(): Capability[] {
  const edited = useServices();
  return useMemo(() => {
    if (!edited) return capabilities;
    return edited.map((row, index) => {
      const match = capabilities.find((item) => item.slug === row.slug || item.title === row.title) ?? capabilities[index % capabilities.length];
      return { slug: row.slug, title: row.title, description: row.description, items: row.items.map((item) => item.name), image: match.image, group: match.group };
    });
  }, [edited]);
}

/** The logo at full size, holding everything the agency does. */
export function Capabilities() {
  const list = useCapabilities();
  const section = useHomepageSection("services");
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-width: 761px)", () => {
      gsap.from(".cap-disc", { xPercent: (index) => [62, 0, -62][index], ease: "none", scrollTrigger: { trigger: ".cap-discs", start: "top 95%", end: "top 25%", scrub: 0.5 } });
      gsap.from(".cap-disc > *", { opacity: 0, ease: "none", scrollTrigger: { trigger: ".cap-discs", start: "top 55%", end: "top 25%", scrub: 0.5 } });
    });
  }, { scope: root });
  if (!sectionVisible(section)) return null;
  return (
    <section ref={root} className="caps paper" data-head="light">
      <div className="caps-head"><h2>{copy(section?.heading, "One team for the whole job")}</h2><p>{copy(section?.body, "The people who plan it also design it, shoot it, run it and answer the phone.")}</p></div>
      <div className="cap-discs">
        {GROUPS.map((group, index) => (
          <div key={group} className={`cap-disc dot-${index}`}>
            <h3>{group}</h3>
            <ul>{list.filter((item) => item.group === group).map((item) => <li key={item.slug}><Link to={`/services#${item.slug}`}>{item.title}</Link></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
