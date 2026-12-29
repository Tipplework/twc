import { useRef } from "react";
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

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".founder-lens img", { clipPath: "circle(0% at 50% 50%)", duration: 1.1, stagger: 0.12, ease: "power3.inOut", scrollTrigger: { trigger: ".founders", start: "top 70%", once: true } });
    });
  }, { scope: root });

  return (
    <Shell>
      <div ref={root}>
        <section className="about-head" data-head="dark">
          <h1>{copy(content.headline, "An agency that behaves like part of your team.")}</h1>
        </section>
        <section className="founders" data-head="dark">
          <h2 className="sr-only">Founders</h2>
          <ul>
            {team.map((person, index) => (
              <li key={person.id}>
                <div className={`founder-lens dot-${index % 3}`}><img src={person.image} alt={person.name} loading="lazy" /></div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                {person.bio && <p>{person.bio}</p>}
                {person.linkedin && <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
              </li>
            ))}
          </ul>
        </section>
        <section className="about-text paper" data-head="light">
          <div><h2>{copy(content.philosophy_heading, "Creative comes first")}</h2><p>{copy(content.philosophy, "Tipple Works Co. is an independent marketing and design agency, led by its founders. We started close to wine, food and hospitality, where people decide with their senses, and we bring that eye to every brand we take on.")}</p></div>
          <div><h2>{copy(content.how_heading, "We stay close")}</h2><p>{copy(content.how, "Some clients hand us a single label. Others hand us the year. Either way you talk to the people doing the work, and we learn your business well enough to argue with you about it.")}</p></div>
        </section>
        <section className="join paper" data-head="light">
          <h2>{copy(content.join_heading, "Want to work here?")}</h2>
          <p>{copy(content.join_body, "Send us something you made and are proud of.")}</p>
          <a className="button is-dark" href={`mailto:${settings.careers_email}`}>{copy(content.join_label, "Email your work")}</a>
        </section>
      </div>
    </Shell>
  );
}
