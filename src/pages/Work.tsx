import { useMemo, useState } from "react";
import { Shell } from "@/components/site/Shell";
import { WorkTile } from "@/components/site/WorkTile";
import { workOrder } from "@/data/caseStudies";
import { copy } from "@/lib/cms/refresh";
import { usePage, usePageSeo, useProjects } from "@/lib/cms/usePublic";

const rank = (slug: string) => { const at = workOrder.indexOf(slug); return at < 0 ? -1 : at; };

export default function Work() {
  usePageSeo("/work");
  const page = usePage("/work");
  const projects = useProjects();
  const [filter, setFilter] = useState("All");
  const ordered = useMemo(() => [...projects].sort((a, b) => rank(a.slug) - rank(b.slug)), [projects]);
  const filters = ["All", ...new Set(ordered.map((project) => project.category))];
  const shown = filter === "All" ? ordered : ordered.filter((project) => project.category === filter);
  return (
    <Shell>
      <section className="work-page" data-head="dark">
        <div className="work-head"><h1>{copy(page?.content?.heading, "Ideas made real.")}</h1>
        <div className="filters" role="group" aria-label="Filter work by industry">
          {filters.map((name) => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}
        </div></div>
        <p className="sr-only" role="status">{shown.length} projects shown</p>
        <div className="work-grid" key={filter}>{shown.map((project, index) => <WorkTile key={project.slug} project={project} heading="h2" eager={index < 3} />)}</div>
      </section>
    </Shell>
  );
}
