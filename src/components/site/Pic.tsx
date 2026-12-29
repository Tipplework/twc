import media from "@/data/media.json";

type Media = Record<string, { w: number; h: number; s: number[] }>;
const library = media as unknown as Media;

type Props = { name: string; alt: string; sizes?: string; eager?: boolean; focus?: string; className?: string };

/** Responsive image from public/work, or a plain image when given a CMS URL. */
export function Pic({ name, alt, sizes = "100vw", eager, focus, className }: Props) {
  const item = library[name];
  const shared = {
    alt, className,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    decoding: "async" as const,
    style: focus ? { objectPosition: focus } : undefined,
    ...(eager ? { fetchpriority: "high" } : {}),
  };
  if (!item) return <img src={name} {...shared} />;
  const url = (width: number) => `/work/${name}-${width}.webp`;
  return (
    <img src={url(item.s[Math.min(1, item.s.length - 1)])} srcSet={item.s.map((width) => `${url(width)} ${width}w`).join(", ")} sizes={sizes} width={item.w} height={item.h} {...shared} />
  );
}

/** One mid-size file, for link previews. */
export const srcOf = (name: string) => (library[name] ? `/work/${name}-${library[name].s[Math.min(1, library[name].s.length - 1)]}.webp` : name);

/** Size of the original, for its shape and so artwork is never enlarged past it. */
export const sizeOf = (name: string): { w: number; h: number } | undefined => library[name];
