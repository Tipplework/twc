import { useMemo, useState } from "react";
import { useClientWall, useHomepageSection } from "@/lib/cms/usePublic";
import { copy, sectionVisible, type WallClient } from "@/lib/cms/refresh";
import { logoWidth } from "./logo";
import { Go } from "./Transition";

function Mark({ client, decorative }: { client: WallClient; decorative?: boolean }) {
  const alt = decorative ? "" : client.name;
  if (client.logo) return <img src={client.logo.src} width={client.logo.w} height={client.logo.h} alt={alt} loading="lazy" decoding="async" style={{ width: `${logoWidth(client.logo)}%` }} />;
  if (client.image) return <img src={client.image} alt={alt} loading="lazy" className="wall-upload" />;
  return <span className="wall-name">{client.name}</span>;
}

/** Homepage: a dozen names, no controls. The full list lives on the About page. */
export function ClientStrip() {
  const clients = useClientWall();
  const section = useHomepageSection("clients");
  const chosen = useMemo(() => {
    const known = clients.filter((client) => client.logo || client.image);
    return [...known.filter((client) => client.brand?.featured), ...known.filter((client) => !client.brand?.featured)].slice(0, 12);
  }, [clients]);
  if (!sectionVisible(section)) return null;
  return (
    <section className="strip paper" data-head="light">
      <div className="strip-head"><div><h2>{copy(section?.heading, "In good company.")}</h2><p>{copy(section?.body, "A growing portfolio of ambitious brands across hospitality, beverages, food, lifestyle, luxury, wellness and technology.")}</p></div><Go to="/about#clients" className="button">View all clients</Go></div>
      <ul>{chosen.map((client) => <li key={client.id}><Mark client={client} /></li>)}</ul>
    </section>
  );
}

export function ClientWall() {
  const clients = useClientWall();
  const section = useHomepageSection("clients");
  const [sector, setSector] = useState("All");
  const sectors = useMemo(() => ["All", ...new Set(clients.map((client) => client.sector))], [clients]);
  if (!sectionVisible(section)) return null;
  const shown = sector === "All" ? clients : clients.filter((client) => client.sector === sector);
  const count = Math.floor(clients.length / 10) * 10;

  return (
    <section className="wall" id="clients" data-head="dark">
      <div className="wall-head">
        <h2>{`${count}+ brands`}</h2>
        <p>Some have been with us for years. Others came for a single label. Every one of them is here.</p>
      </div>
      <div className="wall-tools">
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
