import { useMemo } from "react";
import { ClientStrip } from "@/components/site/ClientWall";
import { HomeHero } from "@/components/site/HomeHero";
import { Shell } from "@/components/site/Shell";
import { Statement } from "@/components/site/Statement";
import { Go } from "@/components/site/Transition";
import { WorkTile } from "@/components/site/WorkTile";
import { homeFeatured } from "@/data/caseStudies";
import { copy, sectionVisible, type SiteProject } from "@/lib/cms/refresh";
import { useFeaturedOverride, useHomepageSection, usePageSeo, useProjects, useTestimonials } from "@/lib/cms/usePublic";

export default function Index() {
  usePageSeo("/");
  const featuredSection = useHomepageSection("featured");
  const quotesSection = useHomepageSection("testimonials");
  const projects = useProjects();
  const chosen = useFeaturedOverride();
  const quotes = useTestimonials();

  const work = useMemo(() => {
    const bySlug = new Map(projects.map((project) => [project.slug, project]));
    return (chosen ?? homeFeatured).map((slug) => bySlug.get(slug)).filter((project): project is SiteProject => Boolean(project));
  }, [projects, chosen]);

  return (
    <Shell>
      <HomeHero headline={["Good work.", "Great brands."]} />
      {sectionVisible(featuredSection) && work.length > 0 && (
        <section className="home-work" data-head="dark">
          <h2 className="sr-only">Selected work</h2>
          <div className="home-grid">{work.map((project) => <WorkTile key={project.slug} project={project} caption={false} />)}</div>
          <Go to="/work" className="button">See all work</Go>
        </section>
      )}
      <Statement />
      <ClientStrip />
      {sectionVisible(quotesSection) && quotes.length > 0 && (
        <section className="quotes paper" data-head="light">
          <h2>{copy(quotesSection?.heading, "What clients say")}</h2>
          {quotes.map((quote) => <figure key={quote.id}><blockquote>{quote.quote}</blockquote><figcaption>{quote.author}, {quote.position}, {quote.company}</figcaption></figure>)}
        </section>
      )}
    </Shell>
  );
}
