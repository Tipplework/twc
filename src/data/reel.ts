/**
 * The homepage reel, in order. `still` and `tall` are images in public/work.
 * `film` is a name in public/film, with an upright cut called name-tall unless
 * `tallStill` says phones should see the photo instead.
 */
export type ReelShot = { slug: string; what: string; still: string; tall: string; film?: string; tallStill?: boolean; seconds: number; focus: [number, number]; shade: number };

export const reel: ReelShot[] = [
  { slug: "game-on", what: "Launch film", still: "film-reel-game-on", tall: "film-reel-game-on-tall", film: "reel-game-on", seconds: 5.2, focus: [0.5, 0.5], shade: 0.66 },
  { slug: "sula-fest", what: "Festival", still: "fest-main", tall: "fest-fire", film: "reel-fest", tallStill: true, seconds: 5, focus: [0.5, 0.5], shade: 0.6 },
  { slug: "shaze", what: "Campaign film", still: "film-reel-shaze", tall: "film-reel-shaze-tall", film: "reel-shaze", seconds: 4.4, focus: [0.5, 0.5], shade: 0.8 },
  { slug: "provogue", what: "Product photography", still: "prov-group", tall: "prov-group-tall", seconds: 3, focus: [0.5, 0.6], shade: 0.72 },
  { slug: "bhut", what: "Identity and posters", still: "film-reel-bhut", tall: "film-reel-bhut-tall", film: "reel-bhut", seconds: 3.4, focus: [0.5, 0.5], shade: 0.86 },
  { slug: "otherside", what: "Launch campaign", still: "os-pour-wide", tall: "os-pour", seconds: 3, focus: [0.5, 0.5], shade: 0.78 },
  { slug: "paul-and-mike", what: "Packaging and film", still: "film-reel-pm", tall: "film-reel-pm-tall", film: "reel-pm", seconds: 4.2, focus: [0.5, 0.5], shade: 0.8 },
  { slug: "china-south", what: "Restaurant identity", still: "film-reel-china", tall: "film-reel-china-tall", film: "reel-china", seconds: 3.4, focus: [0.5, 0.5], shade: 0.78 },
];
