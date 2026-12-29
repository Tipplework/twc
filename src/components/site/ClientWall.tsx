import { useMemo, useRef, useState } from "react";
import { useClientWall, useHomepageSection } from "@/lib/cms/usePublic";
import { copy, sectionVisible, type WallClient } from "@/lib/cms/refresh";
import { gsap, useGSAP } from "@/lib/motion";
import { Go } from "./Transition";

/** Equal visual weight: same area for every mark, eased by how solid its ink is. Returns a share of the cell width. */
function logoWidth({ w, h, ink }: { w: number; h: number; ink: number }) {
  return Math.min(74, Math.max(26, 37 * Math.sqrt(w / h) * Math.pow(0.42 / Math.max(ink, 0.15), 0.22)));
}

function Mark({ client, decorative }: { client: WallClient; decorative?: boolean }) {
  const alt = decorative ? "" : client.name;
  if (client.logo) return <img src={client.logo.src} width={client.logo.w} height={client.logo.h} alt={alt} loading="lazy" decoding="async" style={{ width: `${logoWidth(client.logo)}%` }} />;
  if (client.image) return <img src={client.image} alt={alt} loading="lazy" className="wall-upload" />;
  return <span className="wall-name">{client.name}</span>;
}

/** Two bands of marks that drift past and lean into the direction you scroll. */
function Bands({ clients }: { clients: WallClient[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const loops = useRef<gsap.core.Tween[]>([]);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      loops.current = gsap.utils.toArray<HTMLElement>(".band-run", root.current).map((run, index) =>
        gsap.fromTo(run, { xPercent: index % 2 ? -50 : 0 }, { xPercent: index % 2 ? 0 : -50, duration: 70, ease: "none", repeat: -1, scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause", onUpdate: (self) => {
          const tween = loops.current[index];
          if (!tween || tween.paused()) return;
          tween.timeScale(1 + Math.min(5, Math.abs(self.getVelocity()) / 350));
          gsap.to(tween, { timeScale: 1, duration: 1.2, overwrite: true });
        } } }));
    });
  }, { scope: root, dependencies: [clients.length], revertOnUpdate: true });
  const half = Math.ceil(clients.length / 2);
  return (
    <div ref={root} className="bands">
      {[clients.slice(0, half), clients.slice(half)].map((row, index) => (
        <div className="band" key={index} aria-hidden="true"><div className="band-run">{[...row, ...row].map((client, at) => <span key={at}><Mark client={client} decorative /></span>)}</div></div>
      ))}
      <button type="button" className="bands-pause" onClick={() => { loops.current.forEach((tween) => tween.paused(playing)); setPlaying(!playing); }}>{playing ? "Pause the logos" : "Play the logos"}</button>
    </div>
  );
}

export function ClientWall() {
  const clients = useClientWall();
  const section = useHomepageSection("clients");
  const [sector, setSector] = useState("All");
  const sectors = useMemo(() => ["All", ...new Set(clients.map((client) => client.sector))], [clients]);
  const stars = useMemo(() => clients.filter((client) => client.logo && (client.brand?.featured || client.href)), [clients]);
  if (!sectionVisible(section)) return null;
  const shown = sector === "All" ? clients : clients.filter((client) => client.sector === sector);
  const count = Math.floor(clients.length / 10) * 10;

  return (
    <section className="wall" id="clients" data-head="dark">
      <div className="wall-head">
        <h2>{copy(section?.heading, `${count}+ brands`)}</h2>
        <p>From national names to restaurants opening their first door. Some gave us the year, some a single label.</p>
      </div>
      <Bands clients={stars} />
      <div className="wall-tools">
        <h3>Everyone we’ve worked with</h3>
        <div className="filters" role="group" aria-label="Filter brands by industry">
          {sectors.map((name) => <button key={name} type="button" aria-pressed={sector === name} onClick={() => setSector(name)}>{name}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{shown.length} brands shown</p>
      <ul className="wall-grid" key={sector}>
        {shown.map((client, index) => {
          const body = <><span className="wall-mark"><Mark client={client} /></span><span className="wall-note"><b aria-hidden="true">{client.name}</b>{client.brand?.scope && <span>{client.brand.scope}{client.brand.years ? `, ${client.brand.years}` : ""}</span>}</span></>;
          return <li key={client.id} className={`wall-cell dot-${index % 3}`}>{client.href ? <Go to={client.href}>{body}</Go> : <div>{body}</div>}</li>;
        })}
      </ul>
    </section>
  );
}
