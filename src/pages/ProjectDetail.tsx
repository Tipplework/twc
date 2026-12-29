import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import { Discs } from "@/components/site/Discs";
import { Film } from "@/components/site/Film";
import { Pic, srcOf, widthOf } from "@/components/site/Pic";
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

/** Phones crop covers to a tall box, so they need a wider file. scripts/page-meta.ts preloads with the same value. */
const COVER = "(max-width: 760px) 170vw, 100vw";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const preview = new URLSearchParams(useLocation().search).get("preview") === "1";
  const { project, next, missing } = useProject(slug, preview);
  const all = useProjects();
  const root = useRef<HTMLDivElement>(null);
  const related = useMemo(
    () => all.filter((item) => item.slug !== project?.slug && item.slug !== next?.slug && item.category === project?.category).slice(0, 2),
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
    if (!root.current?.querySelector(".case-cover")) return;
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".case-cover", { clipPath: "circle(12% at 50% 40%)" }, { clipPath: "circle(100% at 50% 40%)", duration: 1.4, delay: 0.1, ease: "power3.inOut" });
      gsap.fromTo(".case-cover > *", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".case-cover", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".case-title .rise", { yPercent: 110, duration: 1, delay: 0.2 });
    });
  }, { scope: root, dependencies: [project?.slug], revertOnUpdate: true });

  if (!project || missing) return <NotFound />;

  const { study } = project;
  const fresh = Boolean(study && project.copyIsNew);
  const seedGallery = isSeedGallery(project);
  const plates = study && seedGallery ? study.plates : [];
  const uploads = seedGallery && study ? [] : galleryPlates(project.gallery);
  const cover = project.coverImage || project.image;
  const [field, ink] = study?.colour ?? ["#000", "#fff"];
  const facts = [
    { label: "Client", value: project.client },
    { label: "Industry", value: project.category },
    { label: "When", value: project.year },
    { label: "Engagement", value: fresh ? study?.engagement : undefined },
  ].filter((fact) => fact.value);

  return (
    <Shell>
      <article ref={root} className="case">
        <header className="case-head" data-flat="" data-head={ink === "#fff" ? "dark" : "light"} style={{ background: field, color: ink }}>
          <h1 className="case-title mask"><span className="rise">{project.title}</span></h1>
          {fresh && <p>{study?.line}.</p>}
          <div className={`case-cover${study?.discs ? " is-discs" : (widthOf(cover) ?? 2000) < 1200 ? " is-small" : ""}`}>
            {study?.discs && project.coverIsNew ? <Discs /> : study?.film && project.coverIsNew ? <Film sizes={COVER} film={study.film} alt={study.coverAlt} eager focus={study.focus} /> : <Pic sizes={COVER} name={cover} alt={study?.coverAlt || project.title} eager focus={study?.focus} />}
          </div>
        </header>
        <div className="case-body paper" data-head="light">
          <div className="case-intro">
            <div className="case-copy">
              <p>{formatProjectCopy(project.description || "")}</p>
              {fresh && study?.approach && <p>{study.approach}</p>}
            </div>
            <div className="case-facts">
              <dl>{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
              {study && <><h2>What we did</h2><ul>{study.scope.map((item) => <li key={item}>{item}</li>)}</ul></>}
              <ShareProject title={project.title} />
            </div>
          </div>
          {isUsableVideo(project.videoUrl, project.videoConfirmed) && (
            <div className="case-video"><iframe src={project.videoUrl} title={project.title} allow="fullscreen; picture-in-picture" allowFullScreen loading="lazy" /></div>
          )}
          {plates.length > 0 && (
            <div className="plates">{plates.map((plate) => <figure key={plate.image} className={`plate-${plate.size || "full"}${plate.field ? " is-field" : ""}`} style={plate.field ? { background: plate.field, "--own": `${widthOf(plate.image)}px` } as React.CSSProperties : undefined}>{plate.film ? <Film film={plate.film} alt={plate.alt} sizes="(max-width: 760px) 100vw, 50vw" /> : <Pic name={plate.image} alt={plate.alt} sizes={plate.size === "full" ? "100vw" : "(max-width: 760px) 100vw, 50vw"} />}</figure>)}</div>
          )}
          {uploads.length > 0 && (
            <div className="plates">{uploads.map((plate, index) => <figure key={plate.src} className="plate-full"><Pic name={plate.src} alt={plate.caption || `${project.title}, image ${index + 1}`} />{plate.caption && <figcaption>{plate.caption}</figcaption>}</figure>)}</div>
          )}
          {seedGallery && study?.board && (
            <details className="case-board"><summary>See the full project board</summary><Pic name={study.board} alt={`Complete ${project.title} project board`} sizes="(max-width: 1100px) 100vw, 1100px" /></details>
          )}
        </div>
        {related.length > 0 && (
          <section className="related paper" data-head="light"><h2>More in {project.category.toLowerCase()}</h2><div className="work-grid">{related.map((item) => <WorkTile key={item.slug} project={item} />)}</div></section>
        )}
        {next && next.slug !== project.slug && (
          <Go to={`/project/${next.slug}`} className="case-next" data-head="dark">
            <span className="case-next-media"><Pic name={next.coverImage || next.image} alt="" focus={next.study?.focus} /></span>
            <span className="case-next-text"><span>Next project</span><strong>{next.title}</strong></span>
          </Go>
        )}
      </article>
    </Shell>
  );
}
