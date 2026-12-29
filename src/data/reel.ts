/** The homepage reel, in order. `still` and `tall` are images in public/work, `film` is a name in public/film. */
export type ReelShot = { slug: string; still: string; tall: string; film?: string; seconds: number; focus: [number, number]; shade: number };

export const reel: ReelShot[] = [
  { slug: "game-on", still: "film-game-on", tall: "film-game-on-tall", film: "game-on", seconds: 6.4, focus: [0.5, 0.5], shade: 0.62 },
  { slug: "paul-and-mike", still: "hero-pm", tall: "hero-pm-tall", seconds: 4.6, focus: [0.5, 0.4], shade: 0.78 },
  { slug: "sula-fest", still: "hero-fest", tall: "hero-fest-tall", seconds: 4.6, focus: [0.5, 0.4], shade: 0.7 },
  { slug: "shaze", still: "film-shaze", tall: "film-shaze-tall", film: "shaze", seconds: 6, focus: [0.5, 0.5], shade: 0.82 },
  { slug: "beyond-by-sula", still: "hero-table", tall: "hero-table-tall", seconds: 4.6, focus: [0.5, 0.6], shade: 0.7 },
];
