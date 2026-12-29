import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ClientWall } from "@/components/site/ClientWall";
import { Shell } from "@/components/site/Shell";
import { fallbackSettings, fallbackTeam } from "@/lib/cms/fallback";
import { Sentences } from "@/components/site/Sentences";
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
          <h1><Sentences>{copy(content.headline, "Independent by design. Collaborative by nature.")}</Sentences></h1>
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
          <div><h2>{copy(content.philosophy_heading, "We answer to the work")}</h2><p>{copy(content.philosophy, "TWC is an independent creative and marketing company in Mumbai, led by its three founders. There is no holding company upstairs and no house style to defend. We learned our craft in wine, food and hospitality, where people decide with their senses, and we still judge an idea by whether anyone would feel it.")}</p></div>
          <div><h2>{copy(content.how_heading, "A seat at your table")}</h2><p>{copy(content.how, "We work as an extension of our clients’ marketing teams. That can mean one label, a launch or the entire year, as it has with Sula Vineyards and Paul And Mike since 2022. You speak to the people making the work, and we learn the business well enough to have a point of view on it.")}</p></div>
        </section>
        <ClientWall />
        <section className="join" data-head="dark" data-flat="">
          <h2>{copy(content.join_heading, "Bring your point of view.")}</h2>
          <p>{copy(content.join_body, "We are always glad to meet designers, writers, strategists and producers. Send one thing you made and tell us why it matters.")}</p>
          <a className="button" href={`mailto:${settings.careers_email}`}>{copy(content.join_label, "Send your work")}</a>
        </section>
      </div>
    </Shell>
  );
}
