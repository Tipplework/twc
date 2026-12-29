import { useMemo } from "react";
import { Capabilities } from "@/components/site/Capabilities";
import { ClientWall } from "@/components/site/ClientWall";
import { HomeHero } from "@/components/site/HomeHero";
import { Scenes } from "@/components/site/Scenes";
import { Shell } from "@/components/site/Shell";
import { Statement } from "@/components/site/Statement";
import { WorkIndex } from "@/components/site/WorkIndex";
import { homeFeatured, workOrder } from "@/data/caseStudies";
import { copy, sectionVisible, type SiteProject } from "@/lib/cms/refresh";
import { useFeaturedOverride, useHomepageSection, usePageSeo, useProjects, useTestimonials } from "@/lib/cms/usePublic";

export default function Index() {
  usePageSeo("/");
  const featuredSection = useHomepageSection("featured");
  const quotesSection = useHomepageSection("testimonials");
  const projects = useProjects();
  const chosen = useFeaturedOverride();
  const quotes = useTestimonials();

  const pick = useMemo(() => {
    const bySlug = new Map(projects.map((project) => [project.slug, project]));
    return (slugs: string[]) => slugs.map((slug) => bySlug.get(slug)).filter((project): project is SiteProject => Boolean(project));
  }, [projects]);
  const lead = chosen ?? homeFeatured;
  const scenes = pick(lead);
  const rest = pick([...workOrder.filter((slug) => !lead.includes(slug)), ...projects.map((project) => project.slug).filter((slug) => !workOrder.includes(slug) && !lead.includes(slug))]);

  return (
    <Shell>
      <HomeHero headline={["Good work.", "Great brands."]} />
      <Statement />
      {sectionVisible(featuredSection) && <Scenes projects={scenes} />}
      <WorkIndex projects={rest} />
      <ClientWall />
      {sectionVisible(quotesSection) && quotes.length > 0 && (
        <section className="quotes paper" data-head="light">
          <h2>{copy(quotesSection?.heading, "What clients say")}</h2>
          {quotes.map((quote) => <figure key={quote.id}><blockquote>{quote.quote}</blockquote><figcaption>{quote.author}, {quote.position}, {quote.company}</figcaption></figure>)}
        </section>
      )}
      <Capabilities />
    </Shell>
  );
}
