import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ClientWall } from "@/components/site/ClientWall";
import { Shell } from "@/components/site/Shell";
import { fallbackSettings, fallbackTeam } from "@/lib/cms/fallback";
import { copy } from "@/lib/cms/refresh";
import { usePage, usePageSeo, useSiteSettings, useTeam } from "@/lib/cms/usePublic";
import { gsap, useGSAP } from "@/lib/motion";

export default function About() {
  usePageSeo("/about");
  const content = usePage("/about")?.content || {};
  const settings = useSiteSettings(fallbackSettings);
  const team = useTeam(fallbackTeam);
  const root = useRef<HTMLDivElement>(null);

  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }), 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
gsap.from(".founder-photo", { yPercent: (index) => [12, 0, 22][index] ?? 12, ease: "none", scrollTrigger: { trigger: ".founders", start: "top bottom", end: "top 20%", scrub: 0.4 } });
    });
  }, { scope: root });

  return (
    <Shell>
      <div ref={root}>
        <section className="about-head paper" data-head="light">
          <h1>{copy(content.headline, "TWC works like part of your team.")}</h1>
        </section>
        <section className="founders paper" data-head="light">
          <h2 className="sr-only">Founders</h2>
          <ul>
            {team.map((person, index) => (
              <li key={person.id}>
                <div className={`founder-photo dot-${index % 3}`}><img src={person.image} alt={person.name} loading="lazy" /></div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                {person.bio && <p>{person.bio}</p>}
                {person.linkedin && <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
              </li>
            ))}
          </ul>
        </section>
        <section className="about-text paper" data-head="light">
          <div><h2>{copy(content.philosophy_heading, "Creative comes first")}</h2><p>{copy(content.philosophy, "TWC is an independent agency, run by the three people above. We grew up on wine, food and hospitality, where people decide with their senses. That is still how we judge work, whether it’s a chocolate bar, a suitcase, a camera or a music festival.")}</p></div>
          <div><h2>{copy(content.how_heading, "We stay close")}</h2><p>{copy(content.how, "Some clients hand us a single label. Others, like Sula Vineyards and Paul And Mike, have handed us the whole year since 2022. Either way, you talk to the people doing the work, and we learn your business well enough to argue with you about it.")}</p></div>
        </section>
        <ClientWall />
        <section className="join" data-head="dark" data-flat="">
          <h2>{copy(content.join_heading, "Want to work here?")}</h2>
          <p>{copy(content.join_body, "Send us something you made and are proud of.")}</p>
          <a className="button" href={`mailto:${settings.careers_email}`}>{copy(content.join_label, "Email your work")}</a>
        </section>
      </div>
    </Shell>
  );
}
