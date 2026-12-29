import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/motion";
import { Pic } from "./Pic";

/** Skip films when the visitor is saving data or on a slow line. */
export const lightConnection = () => {
  const link = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(link?.saveData || (link?.effectiveType && link.effectiveType !== "4g"));
};

type Props = { film: string; alt: string; sizes?: string; focus?: string; eager?: boolean; /** There is an upright cut, name-tall, for upright screens. */ tall?: boolean };
/** scripts/page-meta.ts preloads with the same value. */
export const UPRIGHT = "(max-aspect-ratio: 4/5)";

/** A silent looping film from public/film over its still. It loads near the viewport and pauses away from it. */
export function Film({ film, alt, sizes, focus, eager, tall }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = video.current;
    if (!el || reducedMotion() || lightConnection()) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!el.src) el.src = `/film/${film}${tall && window.matchMedia(UPRIGHT).matches ? "-tall" : ""}.mp4`;
        el.play().catch(() => undefined);
      } else el.pause();
    }, { rootMargin: "25% 0px" });
    // The still comes first, so the film never competes with it for bandwidth.
    let timer = 0;
    const begin = () => { timer = window.setTimeout(() => watch.observe(el), 600); };
    const still = el.parentElement!.querySelector("img")!;
    if (still.complete) begin(); else still.addEventListener("load", begin, { once: true });
    return () => { window.clearTimeout(timer); still.removeEventListener("load", begin); watch.disconnect(); el.pause(); };
  }, [film, tall]);
  return (
    <span className="film">
      <picture>
        {tall && <source media={UPRIGHT} srcSet={`/work/film-${film}-tall-640.webp`} />}
        <Pic name={`film-${film}`} alt={alt} sizes={sizes} focus={focus} eager={eager} />
      </picture>
      <video ref={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} style={focus ? { objectPosition: focus } : undefined} onPlaying={(event) => event.currentTarget.classList.add("is-on")} />
    </span>
  );
}
