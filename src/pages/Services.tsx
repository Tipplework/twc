import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useCapabilities } from "@/data/useCapabilities";
import { Pic } from "@/components/site/Pic";
import { Shell } from "@/components/site/Shell";
import { GROUPS } from "@/data/capabilities";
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
      <section className="services-head paper" data-head="light">
        <h1><span>Think it,</span> <span>make it,</span> <span>run it</span></h1>
        <div>
          <p>TWC covers the whole of marketing, so your brand never has to be explained twice. Hire us for one label or the full year. The people who plan it also make it and run it.</p>
          <div className="actions">
            <a className="button is-solid" href={deck} target="_blank" rel="noopener noreferrer">{String(page?.content?.deck_label || "View our deck")}</a>
            <button type="button" className="button" onClick={share}>{copied ? "Link copied" : String(page?.content?.share_label || "Share")}</button>
          </div>
        </div>
      </section>
      {GROUPS.map((group, index) => {
        const items = list.filter((item) => item.group === group);
        return items.length > 0 && (
          <section key={group} className={`service-field dot-${index}`} data-head={index === 2 ? "dark" : "light"} data-flat="" aria-label={group}>
            <h2>{group}</h2>
            <div>
              {items.map((item) => (
                <article key={item.slug} id={item.slug}>
                  <div className="service-pic"><Pic name={item.image} alt="" sizes="(max-width: 760px) 100vw, 26vw" /></div>
                  <div><h3>{item.title}</h3><p>{item.description}</p><ul>{item.items.map((name) => <li key={name}>{name}</li>)}</ul></div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </Shell>
  );
}
