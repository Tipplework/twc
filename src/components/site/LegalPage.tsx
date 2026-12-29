import { fallbackSettings } from "@/lib/cms/fallback";
import { usePage, usePageSeo, useSiteSettings } from "@/lib/cms/usePublic";
import { Shell } from "./Shell";

type Props = { path: "/privacy-policy" | "/terms-of-service"; heading: string; intro: string; items: string[]; closing: string };

export function LegalPage({ path, heading, intro, items, closing }: Props) {
  usePageSeo(path);
  const settings = useSiteSettings(fallbackSettings);
  const content = usePage(path)?.content || {};
  const list = Array.isArray(content.items) ? content.items.map(String) : items;
  return (
    <Shell invite={false}>
      <article className="legal paper" data-head="light">
        <h1>{String(content.heading || heading)}</h1>
        <p>{String(content.effective || "Effective Date: June 2025")}</p>
        <p>{String(content.intro || intro)}</p>
        <ul>{list.map((item) => { const at = item.indexOf(":"); return <li key={item}>{at > 0 && at < 30 ? <><strong>{item.slice(0, at)}:</strong>{item.slice(at + 1)}</> : item}</li>; })}</ul>
        <p>{String(content.closing || closing)} <a href={`mailto:${settings.admin_email}`}>{settings.admin_email}</a>.</p>
      </article>
    </Shell>
  );
}
