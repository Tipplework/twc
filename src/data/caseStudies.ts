/**
 * Editorial content for each public project, keyed by its existing slug.
 * Scope and dates follow the agency's work history. No results are quoted
 * because none have been verified. CMS edits take priority over this file:
 * see src/lib/cms/refresh.ts.
 */
export type Plate = { image: string; alt: string; size?: "full" | "half" | "third" | "tall"; film?: string; /** Colour behind artwork that is shown at its own size instead of filling the space. */ field?: string };
export type CaseStudy = {
  title: string;
  line: string;
  sector: "Alco-bev" | "Hospitality" | "Food & beverage" | "Lifestyle" | "Events" | "Technology";
  years: string;
  engagement: string;
  overview: string;
  approach?: string;
  scope: string[];
  /** Background and text colour for the page opening. */
  colour: [string, string];
  client?: string;
  cover: string;
  /** Opens on the three circles instead of one image. */
  discs?: boolean;
  /** Silent film in public/film, played over the cover. */
  film?: string;
  coverAlt: string;
  focus?: string;
  inset?: string;
  plates: Plate[];
  board?: string;
};

export const caseStudies: Record<string, CaseStudy> = {
  "sula-fest": {
    title: "SulaFest", line: "Marketing and running India's vineyard music festival, end to end", sector: "Events", years: "2022–present", engagement: "Annual project",
    overview: "SulaFest brings music, wine, food and a very large crowd to Sula Vineyards in Nashik. Tipple Works Co. looks after how the festival is seen before the gates open and how it runs once they do.",
    approach: "One campaign idea has to survive everything: a ticketing post, a wristband, a food stall, the main stage itself. We design the festival as a single identity and stay on the ground with it, managing sponsors, creators and content crews through the weekend.",
    scope: ["Festival marketing", "Creative and design", "On-ground execution", "Influencer management", "Sponsor onboarding and experience", "On-ground content"],
    colour: ["#f26a1b", "#000"], cover: "fest-kv", coverAlt: "SulaFest 2027 key visual: a hot-air balloon made of vines and vinyl over an orange sunrise", focus: "50% 45%", inset: "sulafest-canopy",
    plates: [
      { image: "fest-canopy", alt: "Guests under rows of coloured fabric at SulaFest", size: "full" },
      { image: "fest-friends", alt: "Two friends with wine under a sign reading Live The Sula Life", size: "half" },
      { image: "fest-letters", alt: "Friends in front of tall SulaFest letters among the vines", size: "half" },
      { image: "fest-grapes", alt: "Grape stomping in wooden barrels at a sponsor area", size: "full" },
      { image: "fest-stage", alt: "The amphitheatre stage before the crowd arrives", size: "full" },
      { image: "sulafest-crowd", alt: "Performers facing a packed crowd under falling confetti", size: "full" },
      { image: "sulafest-night", alt: "Fireworks over the SulaFest main stage at night", size: "full" },
      { image: "sulafest-day", alt: "The festival crowd in front of the stage in daylight", size: "half" },
      { image: "fest-dusk", alt: "Food stalls and a crowd at dusk", size: "half" },
    ], board: "board-sulafest",
  },
  "paul-and-mike": {
    title: "Paul And Mike", line: "Packaging, campaigns and content for farm-to-bar chocolate", sector: "Food & beverage", years: "2022–present", engagement: "Retainer",
    overview: "Paul And Mike makes chocolate from Indian cacao, farm to bar. We have been its marketing team since 2022, across the pack, the shelf, the feed and the festive table.",
    approach: "Every flavour gets a world of its own, and the pack always leads. The same drawing that sells a bar in a shop becomes the campaign, the gift box and the booth.",
    scope: ["Packaging design", "Brand campaigns", "Social media", "Performance marketing", "Influencer marketing", "Hospitality activations", "Amazon A+ content", "Photo and video shoots"],
    colour: ["#0c3b24", "#fff"], cover: "hero-pm", coverAlt: "The Paul And Mike Christmas Wonder Bar and its pack by candlelight", focus: "40% 50%", inset: "paulmike-kunafa",
    plates: [
      { image: "pm-velvet", alt: "Christmas house pack hanging over green velvet and three truffles", size: "half" },
      { image: "pm-snow", alt: "Christmas Wonder Bar and pack standing in snow", size: "half" },
      { image: "pm-dieline", alt: "Flat artwork for the Christmas Wonder Bar pack", size: "full" },
      { image: "pm-wonderbox", alt: "Red Christmas Wonder Box with chocolate figures", size: "half" },
      { image: "pm-hand", alt: "A hand reaching into a blue Christmas Wonder Box", size: "half" },
      { image: "paulmike-popcorn", alt: "Chocolate popcorn boxes on a cream blanket", size: "full" },
      { image: "paulmike-kunafa", alt: "Campaign for the Dubai Kunafa chocolate bar", size: "third" },
      { image: "paulmike-barks", alt: "Campaign for mixed berry chocolate barks", size: "third" },
      { image: "paulmike-tree", alt: "Christmas chocolate packs hanging in a decorated tree", size: "third" },
      { image: "paulmike-dates", alt: "Poster reading Dates sweetened chocolate done right", size: "half" },
      { image: "paulmike-booth", alt: "Design for a wooden Paul And Mike chocolate booth", size: "half" },
    ], board: "board-paulmike",
  },
  provogue: {
    title: "Provogue Luggage", line: "Taking a fashion name into travel", sector: "Lifestyle", years: "2024–25", engagement: "Retainer, completed",
    overview: "Provogue helped define urban style in India. In 2024 the name moved into luggage, and Tipple Works Co. led the brand's marketing for the launch.",
    approach: "We treated the suitcases as fashion. The imagery lives in the street and the desert rather than an airport, and the colour of each case set the palette for everything around it.",
    scope: ["Go-to-market", "Brand identity", "Packaging", "Photo and video shoots", "Performance marketing"],
    colour: ["#c9a07a", "#000"], cover: "provogue-desert", coverAlt: "Two Provogue suitcases wheeled across desert sand", focus: "62% 50%", inset: "provogue-yellow",
    plates: [
      { image: "provogue-street", alt: "A purple Provogue suitcase beside a painted wall", size: "third" },
      { image: "provogue-yellow", alt: "A traveller in sunglasses with a yellow Provogue suitcase", size: "third" },
      { image: "provogue-pink", alt: "Launch offer with a pink suitcase on a plinth", size: "third" },
      { image: "provogue-launch", alt: "Website banner with a row of pink and grey suitcases", size: "full" },
    ], board: "board-provogue",
  },
  "sula-vineyards": {
    title: "Sula Vineyards", line: "The full marketing mandate for the house of Sula", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "Since 2022 we have worked as part of Sula's marketing team, across its wines, its vineyards and the calendar of moments in between.",
    approach: "Sula speaks to first-time wine drinkers and to people who already know their vintages. The work keeps the sun at its centre and lets everything else change with the season, the city and the glass.",
    scope: ["Offline, trade and online creative", "Event creative", "Content", "Social media", "Influencer marketing", "AI content", "Performance marketing"],
    colour: ["#fedc00", "#000"], cover: "sula-bottles", coverAlt: "Sula Tropicale bottles among mirror balls", focus: "50% 45%", inset: "sula-sorbet",
    plates: [
      { image: "sula-sorbet", alt: "Poster for the Sula Vineyards Sorbet Soiree in Delhi", size: "third" },
      { image: "sula-cans", alt: "Holi campaign for Sula wine in cans", size: "third" },
      { image: "sula-bottles", alt: "Sula Tropicale among mirror balls", size: "third" },
      { image: "sula-auto", alt: "A yellow auto-rickshaw carrying giant Sula bottles", size: "half" },
      { image: "domaine-bar", alt: "The blue tasting bar at Domaine Sula", size: "half" },
      { image: "vineyard-suns", alt: "Vineyard rows from the air with two large yellow Sula suns", size: "full" },
      { image: "sula-boarding", alt: "Outdoor advertisement offering a tasting for a boarding pass", size: "full" },
      { image: "sula-glorifier", alt: "Retail display concept shaped like an S, with its first sketch", size: "full" },
    ], board: "board-sula",
  },
  sprig: {
    title: "SPRIG", line: "A gourmet pantry, art directed", sector: "Food & beverage", years: "2022–present", engagement: "Retainer",
    overview: "SPRIG makes extracts, seasonings and sauces for people who take cooking seriously. We handle its marketing in full, from the label to the marketplace listing.",
    approach: "The ingredients do the talking. Warm light, real kitchens and food you would actually make give the range one recognisable look on a shelf, a phone or a product page.",
    scope: ["Packaging design", "Brand campaigns", "Social media", "Performance marketing", "Influencer marketing", "Amazon A+ content", "Photo and video shoots"],
    colour: ["#8a5a22", "#fff"], cover: "sprig-jars", coverAlt: "SPRIG seasoning jars in warm afternoon light", focus: "30% 50%", inset: "sprig-cake",
    plates: [
      { image: "sprig-cake", alt: "SPRIG vanilla extract beside a layered strawberry cake", size: "half" },
      { image: "sprig-pancakes", alt: "A bottle of SPRIG vanilla with slices of cake", size: "half" },
      { image: "sprig-grid", alt: "Nine SPRIG social posts seen together", size: "full" },
    ], board: "board-sprig",
  },
  naar: {
    title: "Naar", line: "Social storytelling for a restaurant in the Himalayas", sector: "Hospitality", years: "2024–25", engagement: "Project, completed",
    overview: "Naar is chef Prateek Sadhu's restaurant near Kasauli, built around the food of the Himalayas. We worked on its social media and editing.",
    scope: ["Social media", "Editing", "Content design"],
    colour: ["#1d2a26", "#fff"], cover: "naar-kitchen", coverAlt: "The Naar team gathered around the kitchen counter", focus: "50% 40%",
    plates: [
      { image: "naar-maz", alt: "Announcement for the Naar and Maz collaboration dinner", size: "half" },
      { image: "naar-grid", alt: "Naar's social feed", size: "half" },
    ], board: "board-naar",
  },
  "forbes-w-power": {
    title: "Forbes India W-Power", line: "Event collateral for a programme honouring self-made women", sector: "Events", years: "2025", engagement: "Project",
    overview: "W-Power is the Forbes India programme that recognises self-made women. We designed the marketing collateral that carried the 2025 edition across web, social and print.",
    scope: ["Event marketing collateral", "Social media design", "Editorial and print design"],
    colour: ["#774b9e", "#fff"], cover: "forbes-magazine", coverAlt: "Printed Forbes India W-Power magazine spreads", focus: "50% 50%",
    plates: [
      { image: "forbes-phones", alt: "Three W-Power social posts shown on phones", size: "half" },
      { image: "forbes-laptop", alt: "The W-Power web page on a laptop", size: "half" },
    ], board: "board-forbes",
  },
  zomato: {
    title: "Zomato", line: "Hyperlocal print for cities across Maharashtra", sector: "Food & beverage", years: "2025", engagement: "Project",
    overview: "Zomato needed its offers seen inside restaurants, city by city, across Maharashtra. We designed the artwork and coordinated printing, distribution and placement.",
    approach: "Each city got its own line, in the language people order in. The layout stayed fixed so a new town could be turned around quickly.",
    scope: ["Campaign creative", "Print production", "Regional distribution and placement"],
    colour: ["#cb202d", "#fff"], cover: "zomato-flyer", coverAlt: "A hand holding a red Zomato flyer against dark leaves", focus: "50% 45%",
    plates: [{ image: "zomato-posters", alt: "Two Zomato city posters with localised headlines", size: "full" }], board: "board-zomato",
  },
  space: {
    title: "Space Coffee", line: "Identity and packaging for coffee from another planet", sector: "Food & beverage", years: "2023", engagement: "Project, completed",
    overview: "Space sells Indian speciality coffee in capsules and dip bags. We created the identity, the logo and a packaging system that takes the name literally.",
    scope: ["Brand identity", "Logo", "Packaging"],
    colour: ["#5b0f12", "#fff"], cover: "space-craze", coverAlt: "A Space Coffee capsule box in red light, surrounded by beans", focus: "50% 45%",
    plates: [
      { image: "space-hyperdrive", alt: "Hyperdrive capsule box with an illustrated astronaut", size: "half" },
      { image: "space-boxes", alt: "Two Space single-estate capsule boxes", size: "half" },
      { image: "space-dip", alt: "Launch artwork for Space dip bags", size: "half" },
      { image: "space-capsules", alt: "Red and blue Space coffee capsules", size: "half" },
    ], board: "board-space",
  },
  "estate-monkeys": {
    title: "Estate Monkeys", line: "A loud pack for a serious bean", sector: "Food & beverage", years: "2023", engagement: "Project, completed",
    overview: "Estate Monkeys sells coffee straight from the estate. We created its identity, logo and packaging: a monkey in glasses, and type that refuses to sit still.",
    scope: ["Brand identity", "Logo", "Packaging"],
    colour: ["#f47a20", "#000"], cover: "estate-pouch", coverAlt: "Hands holding a pouch of Estate Monkeys coffee", focus: "50% 50%",
    plates: [
      { image: "estate-cherries", alt: "Freshly picked coffee cherries", size: "full" },
      { image: "estate-bag", alt: "An open bag of Estate Monkeys coffee with scattered beans", size: "half" },
      { image: "estate-boxes", alt: "Estate Monkeys pouch and coffee box", size: "half" },
    ], board: "board-estate",
  },
  DSG: {
    title: "DSG Consumer Partners", line: "Set, stage and story for an investor's annual meeting", sector: "Events", years: "2025–26", engagement: "Annual project",
    overview: "DSG Consumer Partners backs consumer brands. We design and produce its annual general meeting, including the stage, the brand booths and the content that comes out of the room.",
    scope: ["Event marketing collateral", "Stage and booth design", "Production", "Content creation"],
    colour: ["#1c2f6b", "#fff"], cover: "dsg-stage", coverAlt: "Stage design for the DSG Consumer Partners annual meeting", focus: "100% 50%",
    plates: [
      { image: "dsg-booth", alt: "Booth design for a DSG portfolio brand", size: "half" },
      { image: "dsg-entrance", alt: "Entrance and registration design for the DSG meeting", size: "half" },
    ], board: "board-dsg",
  },
  "the-source": {
    title: "The Source at Sula", line: "Everything a guest sees, from the first ad to the room key", sector: "Hospitality", years: "2022–present", engagement: "Retainer",
    overview: "The Source is Sula's vineyard resort in Nashik. We handle its marketing and the design a guest meets on the property itself.",
    scope: ["In-room collateral", "Menus", "Property signage", "Content and social media", "Influencer marketing", "Performance marketing"],
    colour: ["#2f5a2b", "#fff"], cover: "source-green", coverAlt: "The Source seen from the air, a yellow tower in green hills", focus: "50% 55%",
    plates: [
      { image: "source-rows", alt: "A gazebo among rows of vines at The Source", size: "half" },
      { image: "source-arch", alt: "Breakfast table under an arch overlooking the vines", size: "half" },
      { image: "source-stationery", alt: "Stationery and graphic elements for The Source", size: "full" },
      { image: "source-vineyard", alt: "The vineyard road leading to The Source", size: "full" },
    ], board: "board-sourceresort",
  },
  thesourcewines: {
    title: "The Source wines", line: "A quieter label from the same vineyard", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "The Source is Sula's more classical wine label. Our work covers its campaigns, its place in the shop and the objects that go home with it.",
    scope: ["Campaign creative", "Trade marketing and retail display", "Content and social media", "Influencer marketing", "Performance marketing"],
    colour: ["#d9cbb0", "#000"], cover: "sourcewines-basket", coverAlt: "Bottles of The Source wine in a picnic basket", focus: "50% 50%",
    plates: [
      { image: "sourcewines-landmark", alt: "Print advertisement for The Source Moscato", size: "half" },
      { image: "sourcewines-glorifier", alt: "Retail counter design for The Source", size: "half" },
      { image: "sourcewines-totes", alt: "Three tote bags printed with The Source winery", size: "full" },
    ], board: "board-sourcewines",
  },
  "beyond-by-sula": {
    title: "Beyond by Sula", line: "Selling stillness beside a lake", sector: "Hospitality", years: "2022–present", engagement: "Retainer",
    overview: "Beyond is Sula's lakeside resort. We run its content, social media and performance marketing, and design the print guests find when they arrive.",
    scope: ["In-room collateral", "Menus", "Content and social media", "Influencer marketing", "Performance marketing"],
    colour: ["#1f5f6e", "#fff"], cover: "beyond-aerial", coverAlt: "Beyond by Sula seen from above, with its pool and garden", focus: "40% 50%",
    plates: [{ image: "beyond-table", alt: "A long table set for dinner by the lake at night", size: "full" }], board: "board-beyond",
  },
  "york-winery": {
    title: "York Winery", line: "A boutique Nashik winery with its own voice", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "York is a boutique winery in Nashik and part of the Sula family. We look after its creative, content and social media.",
    scope: ["Creative", "Content", "Social media", "Influencer marketing", "Performance marketing"],
    colour: ["#2a1d18", "#fff"], cover: "york-cellar", coverAlt: "The York logo over barrels in the winery cellar", plates: [],
  },
  rasa: {
    title: "RĀSĀ", line: "Sula's premium reds, dressed for the occasion", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "RĀSĀ is the premium label from Sula. Our work keeps it dark, slow and deliberate, in campaigns, content and gifting.",
    scope: ["Creative", "Content", "Social media", "Influencer marketing", "Performance marketing"],
    colour: ["#2b0a12", "#fff"], cover: "rasa-bottles", coverAlt: "Three RĀSĀ bottles behind the RĀSĀ logo", plates: [],
  },
  momoland: {
    title: "Momo Land", line: "A complete identity for a momo chain", sector: "Hospitality", years: "2024", engagement: "Project",
    overview: "Momo Land is a quick-service brand built around momos. We created the whole identity, from the name and logo to the shopfront and the box.",
    scope: ["Naming", "Logo and palette", "Interior graphics", "Menus", "Packaging", "Social media templates"],
    colour: ["#d3202b", "#fff"], cover: "momoland", coverAlt: "The Momo Land logo on deep red", plates: [],
  },
  "buns-and-slices": {
    title: "Buns & Slices", line: "A burger and pizza brand, down to the tiles", sector: "Hospitality", years: "2024", engagement: "Project",
    overview: "Buns & Slices needed to feel like an old favourite on its first day. We designed the identity and carried it through the interior, uniforms, menus and packaging.",
    scope: ["Naming", "Logo and palette", "Interior graphics", "Menus", "Packaging", "Uniforms"],
    colour: ["#dd1f35", "#fff"], cover: "buns-interior", coverAlt: "The Buns & Slices interior with red booths and a painted wall", plates: [{ image: "buns-board", alt: "Buns & Slices uniforms, packaging, interiors and advertising", size: "full" }],
  },
  "game-on": {
    title: "Game On", line: "Launching a 15% ready-to-drink bottle with the volume up", sector: "Alco-bev", years: "2026", engagement: "Retainer", client: "Sula Vineyards",
    overview: "Game On is Sula's ready-to-drink launch: two bottles, Red and Gold, at 15% ABV. We planned the launch and made the work that carried it, from the films to the feed.",
    approach: "The name is a dare, so everything behaves like one. Splashes, neon, loud yellow and red, and a line to answer: make your move. Generative tools sat alongside art direction, which let a small team build a full launch film.",
    scope: ["Launch strategy", "Campaign creative", "Launch and trade films", "Social media", "AI-assisted production", "Trade material"],
    colour: ["#ffc20a", "#000"], cover: "film-game-on", film: "game-on", coverAlt: "A Game On Gold bottle bursting through a splash of liquid gold",
    plates: [
      { image: "go-net", alt: "Poster: a Game On bottle breaking through a net, with the words Make your move", size: "half" },
      { image: "go-open", alt: "A hand popping the cap off a Game On bottle on yellow", size: "half" },
      { image: "go-group", alt: "Friends raising Game On bottles at a table", size: "third" },
      { image: "go-splash", alt: "A bottle rising through a splash on black", size: "third" },
      { image: "go-portrait", alt: "Portrait of a man drinking from a Game On bottle", size: "third" },
      { image: "go-seats", alt: "A Red bottle sitting on a row of red stadium seats", size: "half" },
      { image: "go-cap", alt: "A woman in a cap balancing a bottle against a blue sky", size: "half" },
    ],
  },
  shaze: {
    title: "Shazé", line: "Objects with a point of view, filmed that way", sector: "Lifestyle", years: "2026", engagement: "Retainer", client: "Shazé",
    overview: "Shazé makes statement pieces for the home. We work on its positioning, marketing and creative, including short films built around single objects.",
    approach: "One object, one idea, no clutter. The Adiyogi bust is shot like sculpture, in silver on warm white. The lion gets a room of its own colour. AI-assisted production made the sets possible.",
    scope: ["Brand positioning", "Marketing", "Creative direction", "Short films", "AI-assisted production"],
    colour: ["#f05a12", "#000"], cover: "film-shaze", film: "shaze", coverAlt: "Close view of the closed eyes of a silver Adiyogi sculpture", focus: "50% 50%",
    plates: [
      { image: "film-shaze-lion", film: "shaze-lion", alt: "A silver lion on an orange column", size: "half" },
      { image: "film-shaze-bust", film: "shaze-bust", alt: "The silver Adiyogi bust on white", size: "half" },
    ],
  },
  bhut: {
    title: "Bhut by SPRIG", line: "A hot sauce brand possessed by its own flavour", sector: "Food & beverage", years: "2026–present", engagement: "Retainer", client: "SPRIG",
    overview: "Bhut is SPRIG's range of sauces, chilli oils and seasonings. We built the brand from nothing: the name on the bottle, the skull, the question on the posters and the campaign around them.",
    approach: "Bhut means ghost, and in Hindi you can ask who has been possessed today. That question became the line. A painted skull haunts every layout, and truck-art borders keep it local and loud.",
    scope: ["Brand identity", "Mascot and illustration", "Campaign creative", "Packaging", "Social media", "360° marketing"],
    colour: ["#e5351f", "#fff"], cover: "bhut-skull", coverAlt: "Bhut's blue painted skull mascot wrapped in roses and chillies", focus: "50% 50%",
    plates: [
      { image: "bhut-unleashed", alt: "Poster: Bhut unleashed, with jalapeño salsa and nachos", size: "half" },
      { image: "bhut-smoky", alt: "Poster: Smoky, punchy and wild, with roasted chilli oil", size: "half" },
      { image: "bhut-flavours", alt: "Poster: Flavours that shock, surprise and possess", size: "half" },
      { image: "bhut-wave", alt: "Poster: The first wave of Bhut is upon us, with the three products", size: "half" },
    ],
  },
  "k-hospitality": {
    title: "K Hospitality", line: "Eight restaurants, eight identities, one design team", sector: "Hospitality", years: "2023–present", engagement: "Project", client: "K Hospitality",
    overview: "K Hospitality runs restaurants and food courts. We create complete identities for its brands: Momo Land, Buns & Slices, Desi Streat, Around the Globe, China South, Copper Grillhouse, Malaysia and British Brewing Company.",
    approach: "Each brand has to be read from across a food court in a second, then hold up on a cup, a tray and an apron. We design the logo and the last sauce bottle at the same time.",
    scope: ["Naming", "Logo and palette", "Interiors and signage", "Menus", "Packaging", "Uniforms", "Social media templates"],
    colour: ["#fedc00", "#000"], cover: "k-china-bags", discs: true, coverAlt: "China South bags, Buns & Slices fries and a Desi Streat tray in three circles",
    plates: [
      { image: "k-buns-boxes", alt: "Buns & Slices pizza boxes", size: "half", field: "#f3e6cf" },
      { image: "k-china-apron", alt: "China South apron covered in the noodle bowl mascot", size: "half", field: "#f3c400" },
      { image: "k-china-mascot", alt: "The China South noodle bowl mascot in four colours", size: "full", field: "#d3151d" },
      { image: "k-buns-neon", alt: "Buns & Slices burger character drawn in red neon", size: "third", field: "#2a0a10" },
      { image: "k-china-noodles", alt: "China South poster for Kung Pao noodles", size: "third", field: "#d3151d" },
      { image: "k-china-room", alt: "China South interior with posters over green benches", size: "third", field: "#0f4a3a" },
      { image: "k-buns-cups", alt: "Buns & Slices cups printed with jokes", size: "half", field: "#dd1f35" },
      { image: "k-china-tub", alt: "China South noodle tub", size: "half", field: "#faf8f4" },
      { image: "k-momo-poster", alt: "Momo Land poster: Get onboard a saucy ride", size: "half", field: "#f3e6cf" },
      { image: "k-desi-counter", alt: "The Desi Streat counter lit in orange", size: "half", field: "#5a1d63" },
      { image: "k-copper-front", alt: "Copper Grillhouse on a white corner building", size: "full", field: "#123c37" },
    ],
  },
  "the-haven": {
    title: "The Haven by Sula", line: "A quiet identity for a quiet place", sector: "Hospitality", years: "2022–present", engagement: "Retainer", client: "Sula Vineyards",
    overview: "The Haven is one of Sula's vineyard stays. We designed its identity and the pieces a guest handles, and market it as part of our work for Sula.",
    approach: "A bunch of grapes under an arch, a handwritten name, and three colours borrowed from the hills, the clay and the linen.",
    scope: ["Logo and palette", "In-room collateral", "Signage", "Stationery", "Content and social media"],
    colour: ["#0f5a47", "#fff"], cover: "haven-lobby", coverAlt: "The reception at The Haven, with a chandelier above a stone desk", focus: "50% 45%",
    plates: [
      { image: "haven-colours", alt: "The Haven logo on clay, white and green", size: "full", field: "#f1ebdf" },
      { image: "haven-table", alt: "A table for two on the terrace, looking over the lake", size: "full" },
      { image: "haven-room", alt: "Door hangers, room signs and key cards", size: "full", field: "#e4d8c4" },
      { image: "haven-stationery", alt: "Notebook, tags, tote bags and cards for The Haven", size: "full", field: "#0f5a47" },
    ],
  },
  fujifilm: {
    title: "Fujifilm", line: "Offline creative for people who take pictures seriously", sector: "Technology", years: "2026–present", engagement: "Retainer", client: "Fujifilm Professional Cameras",
    overview: "We are the creative agency for Fujifilm Professional Cameras' offline work. For Spectrum, its photography event, we designed the boards that sent visitors off to shoot, vlog and hunt for clues.",
    approach: "Fujifilm is loved for its colour, so the frame does the work: a border of swatches around calm white, with one task per board.",
    scope: ["Event collateral", "Activity design and copy", "Print design"],
    colour: ["#ffffff", "#000"], cover: "fuji-row", coverAlt: "Four Fujifilm Spectrum activity boards with borders of colour swatches",
    plates: [
      { image: "fuji-frame", alt: "Spectrum activity board: Frame a Friend", size: "half", field: "#8fd0e6" },
      { image: "fuji-spot", alt: "Spectrum activity board: Spot the X-T30 III", size: "half", field: "#f39a8b" },
      { image: "fuji-vlog", alt: "Spectrum activity board: Vlog the Vibe", size: "half", field: "#a98bc9" },
      { image: "fuji-hunt", alt: "Spectrum activity board: Treasure Hunt", size: "half", field: "#f6d56a" },
    ],
  },
};

/** The full-screen homepage scenes, in order. Each has its own layout in Scenes.tsx. */
export const homeFeatured = ["game-on", "sula-fest", "shaze", "paul-and-mike", "k-hospitality", "provogue"];
export const workOrder = ["game-on", "sula-fest", "shaze", "paul-and-mike", "bhut", "k-hospitality", "sula-vineyards", "provogue", "sprig", "fujifilm", "the-haven", "naar", "forbes-w-power", "space", "the-source", "zomato", "DSG", "estate-monkeys", "beyond-by-sula", "thesourcewines", "york-winery", "buns-and-slices", "rasa", "momoland"];
