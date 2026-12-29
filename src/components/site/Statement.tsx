import { useHomepageSection } from "@/lib/cms/usePublic";
import { copy, sectionVisible } from "@/lib/cms/refresh";
import { Sentences } from "./Sentences";
import { Go } from "./Transition";

export function Statement() {
  const section = useHomepageSection("services");
  if (!sectionVisible(section)) return null;
  return (
    <section className="state paper" data-head="light">
      <h2><Sentences>{copy(section?.heading, "More than an agency. An extension of your ambition.")}</Sentences></h2>
      <div>
        <p>{copy(section?.body, "We bring strategic thinking, creative instinct and execution together to solve real brand and business challenges. Across industries, platforms and experiences, we work alongside our partners to build brands with relevance, character and lasting impact.")}</p>
        <Go to="/about" className="button is-solid">Meet TWC</Go>
      </div>
    </section>
  );
}

const DISCIPLINES = [["Strategy", "strategy"], ["Identity", "brand-identity"], ["Campaigns", "creative-design"], ["Content", "social-media"], ["Culture", "influencer-pr"], ["Experiences", "events"], ["Digital", "websites"]];

/** What TWC does, as one sentence of links. */
export function Offer() {
  if (!sectionVisible(useHomepageSection("services"))) return null;
  return (
    <section className="offer" data-head="dark" data-flat="">
      <h2>From the big picture to the smallest detail.</h2>
      <p className="offer-list">{DISCIPLINES.map(([name, slug]) => <span key={slug}><Go to={`/services#${slug}`}>{name}.</Go> </span>)}</p>
      <div><p>One integrated team, built around what your brand needs next.</p><Go to="/services" className="button">Explore services</Go></div>
    </section>
  );
}
