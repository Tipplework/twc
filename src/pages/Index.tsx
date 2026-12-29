import { useMemo } from "react";
import { CapabilityList } from "@/components/site/CapabilityList";
import { ClientWall } from "@/components/site/ClientWall";
import { HomeHero } from "@/components/site/HomeHero";
import { Shell } from "@/components/site/Shell";
import { Go } from "@/components/site/Transition";
import { WorkStack } from "@/components/site/WorkStack";
import { WorkTile } from "@/components/site/WorkTile";
import { homeFeatured, homeGallery } from "@/data/caseStudies";
import { copy, sectionVisible, type SiteProject } from "@/lib/cms/refresh";
import { useFeaturedOverride, useHomepageSection, usePageSeo, useProjects, useTestimonials } from "@/lib/cms/usePublic";
import { reducedMotion } from "@/lib/motion";

export default function Index() {
  usePageSeo("/");
  const hero = useHomepageSection("hero");
  const featuredSection = useHomepageSection("featured");
  const quotesSection = useHomepageSection("testimonials");
  const projects = useProjects();
  const chosen = useFeaturedOverride();
  const quotes = useTestimonials();

  const pick = useMemo(() => {
    const bySlug = new Map(projects.map((project) => [project.slug, project]));
    return (slugs: string[]) => slugs.map((slug) => bySlug.get(slug)).filter((project): project is SiteProject => Boolean(project));
  }, [projects]);
  // Without the scroll sequence SulaFest needs a panel of its own.
  const lead = chosen ? chosen.filter((slug) => slug !== "sula-fest").slice(0, 5) : homeFeatured;
  const stack = pick(reducedMotion() ? ["sula-fest", ...lead] : lead);
  const gallery = pick(homeGallery.filter((slug) => !lead.includes(slug)));

  return (
    <Shell>
      <HomeHero headline={["Good work.", "Great brands."]} circles={hero?.settings.circles !== false} />
      {sectionVisible(featuredSection) && <WorkStack projects={stack} />}
      <section className="gallery paper" data-head="light">
        <div className="gallery-head">
          <h2>Your extended marketing team</h2>
          <p>Tipple Works Co. is an independent, creative-first marketing and design agency. Strategy, design, content, media and events sit in one room, and we work as part of yours.</p>
        </div>
        <div className="gallery-grid">{gallery.map((project) => <WorkTile key={project.slug} project={project} />)}</div>
        <Go to="/work" className="button is-dark">See all work</Go>
      </section>
      <ClientWall />
      {sectionVisible(quotesSection) && quotes.length > 0 && (
        <section className="quotes paper" data-head="light">
          <h2>{copy(quotesSection?.heading, "What clients say")}</h2>
          {quotes.map((quote) => <figure key={quote.id}><blockquote>{quote.quote}</blockquote><figcaption>{quote.author}, {quote.position}, {quote.company}</figcaption></figure>)}
        </section>
      )}
      <CapabilityList />
    </Shell>
  );
}
