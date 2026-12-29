import { useMemo, useState } from "react";
import { useClientWall, useHomepageSection } from "@/lib/cms/usePublic";
import { copy, sectionVisible, type WallClient } from "@/lib/cms/refresh";
import { Go } from "./Transition";

/** Equal visual weight: same area for every mark, eased by how solid its ink is. */
function logoWidth({ w, h, ink }: { w: number; h: number; ink: number }) {
  const ratio = w / h;
  return Math.min(82, Math.max(32, 41 * Math.sqrt(ratio) * Math.pow(0.42 / Math.max(ink, 0.15), 0.22)));
}

function Mark({ client }: { client: WallClient }) {
  if (client.logo) return <img src={client.logo.src} width={client.logo.w} height={client.logo.h} alt={client.name} loading="lazy" decoding="async" style={{ width: `${logoWidth(client.logo)}%` }} />;
  if (client.image) return <img src={client.image} alt={client.name} loading="lazy" className="wall-upload" />;
  return <span className="wall-name">{client.name}</span>;
}

export function ClientWall() {
  const clients = useClientWall();
  const section = useHomepageSection("clients");
  const [sector, setSector] = useState("All");
  const sectors = useMemo(() => ["All", ...new Set(clients.map((client) => client.sector))], [clients]);
  if (!sectionVisible(section)) return null;
  const shown = sector === "All" ? clients : clients.filter((client) => client.sector === sector);

  return (
    <section className="wall paper" id="clients" data-head="light">
      <div className="wall-head">
        <h2>{copy(section?.heading, "Brands we’ve worked with")}</h2>
        <div className="filters" role="group" aria-label="Filter brands by industry">
          {sectors.map((name) => <button key={name} type="button" aria-pressed={sector === name} onClick={() => setSector(name)}>{name}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{shown.length} brands shown</p>
      <ul className="wall-grid" key={sector} style={{ "--count": clients.length } as React.CSSProperties}>
        {shown.map((client, index) => (
          <li key={client.id} className={`wall-cell dot-${index % 3}`}>
            {client.href ? <Go to={client.href} aria-label={`${client.name}: see the work`}><Mark client={client} /></Go> : <div><Mark client={client} /></div>}
          </li>
        ))}
      </ul>
    </section>
  );
}
