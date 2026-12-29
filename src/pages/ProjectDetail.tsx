import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import { Discs } from "@/components/site/Discs";
import { Film } from "@/components/site/Film";
import { logoSize } from "@/data/brands";
import { workAlts, workFields } from "@/data/workAlts";
import { tilePhotos, type Rows } from "@/data/caseStudies";
import { clientLogo, logoWidth } from "@/components/site/logo";
import { Pic, sizeOf, srcOf } from "@/components/site/Pic";
import { Shell } from "@/components/site/Shell";
import { Go } from "@/components/site/Transition";
import { WorkTile } from "@/components/site/WorkTile";
import { isSeedGallery } from "@/lib/cms/refresh";
import { applySeo, useProject, useProjects } from "@/lib/cms/usePublic";
import { gsap, useGSAP } from "@/lib/motion";
import { formatProjectCopy, galleryPlates, isUsableVideo } from "@/lib/projectPresentation";

function ShareProject({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else { await navigator.clipboard.writeText(url); setCopied(true); }
    } catch { /* The visitor closed the share sheet. */ }
  };
  return <button type="button" onClick={share} className="button">{copied ? "Link copied" : "Share this project"}</button>;
}

/** Rows of whole images. Each takes the share of the row its own shape needs, so heights match and nothing is cropped. */
function Gallery({ rows }: { rows?: Rows }) {
  if (!rows?.length) return null;
  return (
    <div className="rows">
      {rows.map((row) => {
        const shapes = row.map((item) => { const size = sizeOf(item.replace("film:", "film-")); return size ? size.w / size.h : 1; });
        const total = shapes.reduce((sum, shape) => sum + shape, 0);
        return (
          <div key={row[0]} className={`row row-${row.length}`}>
            {row.map((item, index) => {
              const name = item.replace("film:", "film-");
              const size = sizeOf(name);
              const field = workFields[name];
              const shape = shapes[index];
              const sizes = `(max-width: 760px) ${shape < 0.95 && row.length > 1 && !(row.length === 3 && index === 0) ? 50 : 100}vw, ${Math.ceil((shape / total) * 100)}vw`;
              return (
                <figure key={item} className={`${shape < 0.95 ? "is-upright" : ""}${field ? " is-field" : ""}`} style={{ "--shape": shape, "--share": shape * 100, "--own": `${size?.w}px`, background: field } as React.CSSProperties}>
                  {item.startsWith("film:") ? <Film film={item.slice(5)} alt={workAlts[name]} sizes={sizes} /> : <Pic name={name} alt={workAlts[name] || ""} sizes={sizes} />}
                </figure>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

const Note = ({ title, children }: { title: string; children: string }) => <div className="case-note"><h2>{title}</h2><p>{children}</p></div>;

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const preview = new URLSearchParams(useLocation().search).get("preview") === "1";
  const { project, next, missing } = useProject(slug, preview);
  const all = useProjects();
  const root = useRef<HTMLDivElement>(null);
  const related = useMemo(
    () => {
      // Same client first, then the same industry, then whatever follows on the work page.
      const here = all.findIndex((item) => item.slug === project?.slug);
      const closeness = (item: typeof all[number]) => (item.client && item.client === project?.client ? 2 : 0) + (item.category === project?.category ? 1 : 0);
      return [...all.slice(here + 1), ...all.slice(0, Math.max(here, 0))]
        .filter((item) => item.slug !== project?.slug && item.slug !== next?.slug)
        .sort((a, b) => closeness(b) - closeness(a)).slice(0, 3);
    },
    [all, project, next]
  );

  useEffect(() => {
    if (!project) return;
    applySeo({
      title: project.seoTitle || `${project.title} | Tipple Works Co.`,
      description: project.seoDescription || project.description || "",
      canonical: `https://www.tippleworks.com/project/${project.slug}`,
      image: project.study && project.coverIsNew ? srcOf(project.study.cover) : project.image,
      indexable: !preview,
    });
  }, [project, preview]);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      // Only when moving within the site: a visitor arriving here should see the work at once.
      if (window.history.state?.idx > 0) gsap.fromTo(".case-hero", { clipPath: "circle(14% at 50% 46%)" }, { clipPath: "circle(100% at 50% 46%)", duration: 1.3, ease: "power3.inOut", clearProps: "clipPath" });
      if (root.current?.querySelector(".case-hero:not(.is-whole)")) gsap.to(".case-media", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".case-hero", start: "top top", end: "bottom top", scrub: true } });
      // The first large image opens out of a circle as it arrives.
      const first = root.current?.querySelector(".case-body .row-1 figure");
      if (first) gsap.fromTo(first, { clipPath: "circle(22% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "none", scrollTrigger: { trigger: first, start: "top 95%", end: "top 35%", scrub: true } });
    });
  }, { scope: root, dependencies: [project?.slug], revertOnUpdate: true });

  if (!project || missing) return <NotFound />;

  const { study } = project;
  const fresh = Boolean(study && project.copyIsNew);
  const notes = fresh ? study : undefined;
  const opening = project.coverIsNew ? study : undefined;
  const logo = clientLogo(project.slug);
  const mark = logo && logoSize(logo);
  const seedGallery = isSeedGallery(project);
  const story = study && seedGallery ? study : undefined;
  const uploads = seedGallery && study ? [] : galleryPlates(project.gallery);
  const cover = project.coverImage || project.image;
  const facts = [
    { label: "Client", value: project.client === project.title || (logo && project.client === study?.title) ? undefined : project.client },
    { label: "Industry", value: project.category },
    { label: "When", value: project.year },
    { label: "Engagement", value: fresh ? study?.engagement : undefined },
  ].filter((fact) => fact.value);

  return (
    <Shell>
      <article ref={root} className="case">
        <div className={`case-hero${opening?.whole ? " is-whole" : ""}${opening?.pair ? " is-pair" : ""}${opening?.discs ? " is-discs" : ""}`} style={opening ? { background: opening.colour[0] } : undefined} data-head={opening?.whole || opening?.discs ? (opening.colour[1] === "#000" ? "light" : "dark") : "dark"} data-flat={opening?.whole || opening?.discs ? "" : undefined}>
          <div className="case-media">
            {opening?.discs ? <Discs /> : opening?.film ? <Film film={opening.film} tall={opening.tall} alt={workAlts[opening.cover]} eager focus={opening.focus} />
              : <Pic name={cover} alt={(opening && workAlts[opening.cover]) || project.title} eager focus={opening?.focus} sizes={opening?.pair ? "50vw" : "100vw"} />}
            {opening?.pair && <Pic name={opening.pair} alt={workAlts[opening.pair]} eager focus={opening.focus} sizes="50vw" />}
          </div>
        </div>
        <header className="case-intro paper" data-head="light">
          <div className="case-id">
            {logo && mark && <div className="case-logo"><img src={`/clients/${logo}.webp`} width={mark.w} height={mark.h} alt={`${project.title} logo`} style={{ width: `${logoWidth(mark)}%` }} /></div>}
            <dl>{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
              {study && <div><dt>Scope</dt><dd>{study.scope.join(", ")}</dd></div>}</dl>
            <ShareProject title={project.title} />
          </div>
          <div className="case-story">
            <h1 className="case-title">{project.title}</h1>
            {notes && <p className="case-line">{notes.line}</p>}
            <p>{formatProjectCopy(project.description || "")}</p>
            {notes && <><Note title="The brief">{notes.brief}</Note><Note title="The thinking">{notes.thinking}</Note></>}
          </div>
        </header>
        <div className="case-body paper" data-head="light">
          <Gallery rows={story?.lead} />
          {notes && <div className="case-words"><Note title="The creative expression">{notes.expression}</Note></div>}
          {story?.board && <div className="case-board"><Pic name={story.board} alt={`${project.title} project board, showing the work in use`} /></div>}
          <Gallery rows={story?.made} />
          <Gallery rows={story?.films} />
          {isUsableVideo(project.videoUrl, project.videoConfirmed) && (
            <div className="case-video"><iframe src={project.videoUrl} title={project.title} allow="fullscreen; picture-in-picture" allowFullScreen loading="lazy" /></div>
          )}
          {notes && <div className="case-words"><Note title="The execution">{notes.execution}</Note></div>}
          <Gallery rows={story?.out} />
          {uploads.length > 0 && (
            <div className="rows">{uploads.map((plate, index) => <figure key={plate.src}><Pic name={plate.src} alt={plate.caption || `${project.title}, image ${index + 1}`} />{plate.caption && <figcaption>{plate.caption}</figcaption>}</figure>)}</div>
          )}
        </div>
        {related.length > 0 && (
          <section className="related" data-head="dark"><h2>Related work</h2><div className="work-grid">{related.map((item) => <WorkTile key={item.slug} project={item} />)}</div></section>
        )}
        {next && next.slug !== project.slug && (
          <Go to={`/project/${next.slug}`} className="case-next" data-head="dark">
            <span className="case-next-media"><Pic name={(next.coverIsNew && tilePhotos[next.slug]?.image) || next.coverImage || next.image} alt="" focus={tilePhotos[next.slug]?.focus || next.study?.focus} /></span>
            <span className="case-next-text"><span>Next project</span><strong style={{ "--long": Math.max(...next.title.split(" ").map((word) => word.length)) } as React.CSSProperties}>{next.title}</strong></span>
          </Go>
        )}
      </article>
    </Shell>
  );
}
