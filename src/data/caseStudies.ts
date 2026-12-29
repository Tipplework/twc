/**
 * Editorial content for each public project, keyed by its existing slug.
 * Scope and dates follow the agency's work history. No results are quoted
 * because none have been verified. CMS edits take priority over this file:
 * see src/lib/cms/refresh.ts.
 */
export type Plate = { image: string; alt: string; size?: "full" | "half" | "third" | "tall" };
export type CaseStudy = {
  title: string;
  line: string;
  sector: "Alco-bev" | "Hospitality" | "Food & beverage" | "Lifestyle" | "Events";
  years: string;
  engagement: string;
  overview: string;
  approach?: string;
  scope: string[];
  cover: string;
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
    cover: "sulafest-crowd", coverAlt: "Performers on the SulaFest stage facing a packed crowd under falling confetti", focus: "50% 60%", inset: "sulafest-canopy",
    plates: [
      { image: "sulafest-night", alt: "Fireworks over the SulaFest main stage at night", size: "full" },
      { image: "sulafest-day", alt: "The festival crowd in front of the stage in daylight", size: "half" },
      { image: "sulafest-canopy", alt: "Guests under a canopy of coloured fabric at SulaFest", size: "half" },
    ], board: "board-sulafest",
  },
  "paul-and-mike": {
    title: "Paul And Mike", line: "Packaging, campaigns and content for farm-to-bar chocolate", sector: "Food & beverage", years: "2022–present", engagement: "Retainer",
    overview: "Paul And Mike makes chocolate from Indian cacao, farm to bar. We have been its marketing team since 2022, across the pack, the shelf, the feed and the festive table.",
    approach: "Every flavour gets a world of its own, and the pack always leads. The same drawing that sells a bar in a shop becomes the campaign, the gift box and the booth.",
    scope: ["Packaging design", "Brand campaigns", "Social media", "Performance marketing", "Influencer marketing", "Hospitality activations", "Amazon A+ content", "Photo and video shoots"],
    cover: "paulmike-popcorn", coverAlt: "Paul And Mike chocolate popcorn boxes on a cream blanket", focus: "35% 60%", inset: "paulmike-kunafa",
    plates: [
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
    cover: "provogue-desert", coverAlt: "Two Provogue suitcases wheeled across desert sand", focus: "62% 50%", inset: "provogue-yellow",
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
    cover: "sula-bottles", coverAlt: "Sula Tropicale bottles among mirror balls", focus: "50% 45%", inset: "sula-sorbet",
    plates: [
      { image: "sula-sorbet", alt: "Poster for the Sula Vineyards Sorbet Soiree in Delhi", size: "third" },
      { image: "sula-cans", alt: "Holi campaign for Sula wine in cans", size: "third" },
      { image: "sula-bottles", alt: "Sula Tropicale among mirror balls", size: "third" },
      { image: "sula-boarding", alt: "Outdoor advertisement offering a tasting for a boarding pass", size: "full" },
      { image: "sula-glorifier", alt: "Retail display concept shaped like an S, with its first sketch", size: "full" },
    ], board: "board-sula",
  },
  sprig: {
    title: "SPRIG", line: "A gourmet pantry, art directed", sector: "Food & beverage", years: "2022–present", engagement: "Retainer",
    overview: "SPRIG makes extracts, seasonings and sauces for people who take cooking seriously. We handle its marketing in full, from the label to the marketplace listing.",
    approach: "The ingredients do the talking. Warm light, real kitchens and food you would actually make give the range one recognisable look on a shelf, a phone or a product page.",
    scope: ["Packaging design", "Brand campaigns", "Social media", "Performance marketing", "Influencer marketing", "Amazon A+ content", "Photo and video shoots"],
    cover: "sprig-jars", coverAlt: "SPRIG seasoning jars in warm afternoon light", focus: "30% 50%", inset: "sprig-cake",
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
    cover: "naar-kitchen", coverAlt: "The Naar team gathered around the kitchen counter", focus: "50% 40%",
    plates: [
      { image: "naar-maz", alt: "Announcement for the Naar and Maz collaboration dinner", size: "half" },
      { image: "naar-grid", alt: "Naar's social feed", size: "half" },
    ], board: "board-naar",
  },
  "forbes-w-power": {
    title: "Forbes India W-Power", line: "Event collateral for a programme honouring self-made women", sector: "Events", years: "2025", engagement: "Project",
    overview: "W-Power is the Forbes India programme that recognises self-made women. We designed the marketing collateral that carried the 2025 edition across web, social and print.",
    scope: ["Event marketing collateral", "Social media design", "Editorial and print design"],
    cover: "forbes-magazine", coverAlt: "Printed Forbes India W-Power magazine spreads", focus: "50% 50%",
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
    cover: "zomato-flyer", coverAlt: "A hand holding a red Zomato flyer against dark leaves", focus: "50% 45%",
    plates: [{ image: "zomato-posters", alt: "Two Zomato city posters with localised headlines", size: "full" }], board: "board-zomato",
  },
  space: {
    title: "Space Coffee", line: "Identity and packaging for coffee from another planet", sector: "Food & beverage", years: "2023", engagement: "Project, completed",
    overview: "Space sells Indian speciality coffee in capsules and dip bags. We created the identity, the logo and a packaging system that takes the name literally.",
    scope: ["Brand identity", "Logo", "Packaging"],
    cover: "space-craze", coverAlt: "A Space Coffee capsule box in red light, surrounded by beans", focus: "50% 45%",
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
    cover: "estate-pouch", coverAlt: "Hands holding a pouch of Estate Monkeys coffee", focus: "50% 50%",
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
    cover: "dsg-stage", coverAlt: "Stage design for the DSG Consumer Partners annual meeting", focus: "100% 50%",
    plates: [
      { image: "dsg-booth", alt: "Booth design for a DSG portfolio brand", size: "half" },
      { image: "dsg-entrance", alt: "Entrance and registration design for the DSG meeting", size: "half" },
    ], board: "board-dsg",
  },
  "the-source": {
    title: "The Source at Sula", line: "Everything a guest sees, from the first ad to the room key", sector: "Hospitality", years: "2022–present", engagement: "Retainer",
    overview: "The Source is Sula's vineyard resort in Nashik. We handle its marketing and the design a guest meets on the property itself.",
    scope: ["In-room collateral", "Menus", "Property signage", "Content and social media", "Influencer marketing", "Performance marketing"],
    cover: "source-rows", coverAlt: "A gazebo among rows of vines at The Source", focus: "50% 55%",
    plates: [
      { image: "source-arch", alt: "Breakfast table under an arch overlooking the vines", size: "third" },
      { image: "source-stationery", alt: "Stationery and graphic elements for The Source", size: "half" },
      { image: "source-vineyard", alt: "The vineyard road leading to The Source", size: "full" },
    ], board: "board-sourceresort",
  },
  thesourcewines: {
    title: "The Source wines", line: "A quieter label from the same vineyard", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "The Source is Sula's more classical wine label. Our work covers its campaigns, its place in the shop and the objects that go home with it.",
    scope: ["Campaign creative", "Trade marketing and retail display", "Content and social media", "Influencer marketing", "Performance marketing"],
    cover: "sourcewines-basket", coverAlt: "Bottles of The Source wine in a picnic basket", focus: "50% 50%",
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
    cover: "beyond-aerial", coverAlt: "Beyond by Sula seen from above, with its pool and garden", focus: "40% 50%",
    plates: [{ image: "beyond-candle", alt: "Invitation to a candlelit dinner at Beyond by Sula", size: "half" }], board: "board-beyond",
  },
  "york-winery": {
    title: "York Winery", line: "A boutique Nashik winery with its own voice", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "York is a boutique winery in Nashik and part of the Sula family. We look after its creative, content and social media.",
    scope: ["Creative", "Content", "Social media", "Influencer marketing", "Performance marketing"],
    cover: "york-cellar", coverAlt: "The York logo over barrels in the winery cellar", plates: [],
  },
  rasa: {
    title: "RĀSĀ", line: "Sula's premium reds, dressed for the occasion", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "RĀSĀ is the premium label from Sula. Our work keeps it dark, slow and deliberate, in campaigns, content and gifting.",
    scope: ["Creative", "Content", "Social media", "Influencer marketing", "Performance marketing"],
    cover: "rasa-bottles", coverAlt: "Three RĀSĀ bottles behind the RĀSĀ logo", plates: [],
  },
  momoland: {
    title: "Momo Land", line: "A complete identity for a momo chain", sector: "Hospitality", years: "2024", engagement: "Project",
    overview: "Momo Land is a quick-service brand built around momos. We created the whole identity, from the name and logo to the shopfront and the box.",
    scope: ["Naming", "Logo and palette", "Interior graphics", "Menus", "Packaging", "Social media templates"],
    cover: "momoland", coverAlt: "The Momo Land logo on deep red", plates: [],
  },
  "buns-and-slices": {
    title: "Buns & Slices", line: "A burger and pizza brand, down to the tiles", sector: "Hospitality", years: "2024", engagement: "Project",
    overview: "Buns & Slices needed to feel like an old favourite on its first day. We designed the identity and carried it through the interior, uniforms, menus and packaging.",
    scope: ["Naming", "Logo and palette", "Interior graphics", "Menus", "Packaging", "Uniforms"],
    cover: "buns-interior", coverAlt: "The Buns & Slices interior with red booths and a painted wall", plates: [{ image: "buns-board", alt: "Buns & Slices uniforms, packaging, interiors and advertising", size: "full" }],
  },
};

/** SulaFest opens the homepage; the rest follow in this order. */
export const homeFeatured = ["paul-and-mike", "provogue", "sula-vineyards", "sprig"];
export const homeGallery = ["the-source", "forbes-w-power", "space", "estate-monkeys", "naar", "zomato"];
export const workOrder = ["sula-fest", "paul-and-mike", "sula-vineyards", "provogue", "sprig", "naar", "forbes-w-power", "space", "zomato", "the-source", "DSG", "estate-monkeys", "beyond-by-sula", "thesourcewines", "buns-and-slices", "york-winery", "rasa", "momoland"];
