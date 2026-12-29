import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useCapabilities } from "@/components/site/CapabilityList";
import { Pic } from "@/components/site/Pic";
import { Shell } from "@/components/site/Shell";
import { usePage, usePageSeo } from "@/lib/cms/usePublic";

export default function Services() {
  usePageSeo("/services");
  const list = useCapabilities();
  const page = usePage("/services");
  const { hash } = useLocation();
  const [copied, setCopied] = useState(false);
  const deck = String(page?.content?.deck_url || "https://drive.google.com/drive/folders/1oD8mWzAWKjpeHTk4_hvnyQf23eSE8Tuk");
  const url = String(page?.content?.share_url || "https://tippleworks.com/services");

  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }), 120);
    return () => window.clearTimeout(timer);
  }, [hash, list]);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "Tipple Works Co.", url });
      else { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 2000); }
    } catch { /* The visitor closed the share sheet. */ }
  };

  return (
    <Shell>
      <section className="services-head" data-head="dark">
        <h1>What we do</h1>
        <div>
          <p>Bring us in for one job or the whole year. The same people think it through, design it, make it and put it in front of customers.</p>
          <div className="actions">
            <a className="button is-light" href={deck} target="_blank" rel="noopener noreferrer">{String(page?.content?.deck_label || "View our deck")}</a>
            <button type="button" className="button" onClick={share}>{copied ? "Link copied" : String(page?.content?.share_label || "Share")}</button>
          </div>
        </div>
      </section>
      <section className="services-list paper" data-head="light">
        {list.map((item) => (
          <article key={item.slug} id={item.slug}>
            <h2>{item.title}</h2>
            <div><p>{item.description}</p><ul>{item.items.map((name) => <li key={name}>{name}</li>)}</ul></div>
            <div className="service-lens"><Pic name={item.image} alt="" sizes="(max-width: 760px) 40vw, 22vw" /></div>
          </article>
        ))}
      </section>
    </Shell>
  );
}
