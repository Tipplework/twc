/**
 * Editorial content for each public project, keyed by its existing slug.
 * Scope and dates follow the agency's work history. There is no "impact"
 * section because no result has been verified. CMS edits take priority over
 * this file: see src/lib/cms/refresh.ts.
 *
 * Every project page has the same order: opening image, logo and introduction,
 * brief and thinking, `lead` images, expression, `board`, `made` (packaging,
 * identity, design), `films`, execution, `out` (social, outdoor, trade).
 * Each inner list is one row. Rows keep every image whole: nothing is cropped.
 * Write "film:name" for a silent film in public/film. Describe each image in
 * workAlts.ts.
 */
export type Rows = string[][];
export type CaseStudy = {
  title: string;
  line: string;
  sector: "Alco-bev" | "Hospitality" | "Food & beverage" | "Lifestyle" | "Events" | "Technology" | "Real estate";
  years: string;
  engagement: string;
  overview: string;
  brief: string;
  thinking: string;
  expression: string;
  execution: string;
  scope: string[];
  /** Background and text colour behind an opening that is not a photo. */
  colour: [string, string];
  client?: string;
  cover: string;
  /** A second upright image beside the cover. */
  pair?: string;
  /** Silent film in public/film, played over the cover. */
  film?: string;
  /** The film also has an upright cut, name-tall, for phones. */
  tall?: boolean;
  /** Show the opening artwork whole instead of filling the screen. */
  whole?: boolean;
  /** Opens on the three circles instead of one image. */
  discs?: boolean;
  focus?: string;
  lead?: Rows;
  board?: string;
  made?: Rows;
  films?: Rows;
  out?: Rows;
};

export const caseStudies: Record<string, CaseStudy> = {
  "sula-fest": {
    title: "SulaFest", line: "One idea, from the first poster to the last encore", sector: "Events", years: "2022–present", engagement: "Annual project",
    overview: "Every February the vineyards at Nashik fill with music. TWC shapes how SulaFest looks before the gates open, and works the ground once they do.",
    brief: "SulaFest returns for its sixteenth edition in February 2027. Regulars know what they are coming for. Newcomers have to understand it from a single post. Both need to feel that this year is its own.",
    thinking: "A festival is remembered as a place, so we design it as one. The sun, the vines and the volume belong to a single world that can hold a line-up poster as easily as a main stage.",
    expression: "Orange sunbursts, fat grapes, vinyl, a balloon grown out of vines. The artwork is loud on purpose. It has to compete with a phone screen in December and a real sunset in February.",
    execution: "Then the drawing becomes a weekend. We bring sponsors on board, look after creators, direct the content crews and stay on site until the crowd has gone home.",
    scope: ["Festival marketing", "Creative and design", "On-ground execution", "Influencer management", "Sponsor onboarding and experience", "On-ground content"],
    colour: ["#f26a1b", "#000"], cover: "fest-main", focus: "50% 50%",
    lead: [["fest-sunset"], ["fest-friends", "fest-fire", "fest-letters"]], board: "board-sulafest",
    made: [["fest-kv"], ["fest-sambata", "fest-tech"], ["fest-land"]],
    films: [["film:fest"]], out: [["fest-canopy", "fest-grapes"], ["fest-dusk", "fest-stage"]],
  },
  "game-on": {
    title: "Game On", line: "A launch that dares you to join in", sector: "Alco-bev", years: "2026", engagement: "Retainer", client: "Sula Vineyards",
    overview: "Game On is Sula’s ready-to-drink launch: two bottles, Red and Gold, at 15% ABV. TWC planned the launch and made the work that carried it.",
    brief: "A wine company was entering a fridge full of beer. Game On needed its own voice, its own friends and a reason to be picked up first.",
    thinking: "The name is already a dare, so we let the whole brand behave like one. No tasting notes. No vineyard. Just a bottle, a moment and a line that waits for an answer: make your move.",
    expression: "Red smoke, gold light, ice, impact. The bottle is shot like an athlete walking out of a tunnel, and the type leans as though it has already started running.",
    execution: "Films led the launch, with stills, social and trade material cut from the same energy. Generative tools worked under art direction, which put scenes within reach that a small crew could not have staged.",
    scope: ["Launch strategy", "Campaign creative", "Launch and trade films", "Social media", "AI-assisted production", "Influencer marketing", "Performance marketing"],
    colour: ["#d80f1a", "#fff"], cover: "film-reel-game-on", film: "reel-game-on", tall: true,
    lead: [["go-net", "go-open"], ["go-group", "go-splash", "go-seats"]],
    films: [["film:game-on"], ["film:game-on-bottle"]], out: [["go-portrait", "go-cap"]],
  },
  "paul-and-mike": {
    title: "Paul And Mike", line: "Indian cacao, wrapped with a sense of occasion", sector: "Food & beverage", years: "2022–present", engagement: "Retainer",
    overview: "Paul And Mike makes chocolate from Indian cacao, farm to bar. TWC has been its marketing team since 2022, across the pack, the shelf, the feed and the festive table.",
    brief: "Fine chocolate from India sits beside imported bars that have had a century’s head start. The packs had to earn the price before anyone broke off a square.",
    thinking: "Chocolate is bought twice: once for yourself, once for someone else. We gave the everyday bars appetite and the gift range theatre, and let both lead with the pack.",
    expression: "Each flavour gets its own small world. Christmas became a house you can hang on a tree, a box with a handle, a bar for a night in the snow. The illustration is generous and the product stays the hero.",
    execution: "The same artwork travels from dieline to shoot to shop. We design the packaging, photograph and film it, run the social and paid media, and build the marketplace pages that sell it.",
    scope: ["Packaging design", "Brand campaigns", "Social media", "Performance marketing", "Influencer marketing", "Hospitality ideas", "Amazon A+ content", "Photo and video shoots"],
    colour: ["#0f1f4d", "#fff"], cover: "film-reel-pm", film: "reel-pm", tall: true,
    lead: [["hero-pm"], ["pm-velvet", "pm-snow"]], board: "board-paulmike",
    made: [["pm-dieline"], ["pm-slab", "pm-wonderbox"]],
    films: [["film:pm-wonderbox", "film:pm-dates"]], out: [["pm-hoho", "pm-across"], ["paulmike-popcorn"]],
  },
  provogue: {
    title: "Provogue Luggage", line: "A fashion name learns to travel", sector: "Lifestyle", years: "2024–25", engagement: "Retainer, completed",
    overview: "Provogue spent years in Indian wardrobes. In 2024 the name moved into luggage, and TWC led the marketing for the launch.",
    brief: "People knew the name from clothes. The job was to carry that recognition into a category that mostly talks about wheels, litres and locks.",
    thinking: "Nobody chooses a jacket by its zip. We treated each suitcase as something you wear, and let colour, not specification, make the introduction.",
    expression: "Purple walls, pastel sets, desert light. The cases stand like models on a set, and every colourway decides the palette of the picture around it.",
    execution: "We worked from go-to-market and identity through to packaging, shoots and performance marketing. The features are all there. They simply arrive after the first impression.",
    scope: ["Go-to-market", "Brand identity", "Packaging", "Photo and video shoots", "Performance marketing"],
    colour: ["#4b3a7d", "#fff"], cover: "prov-group", focus: "50% 60%",
    lead: [["prov-pastel"], ["provogue-street", "provogue-yellow", "provogue-pink"]], board: "board-provogue",
    made: [["prov-line"]], films: [["film:provogue-wave", "film:provogue-coral"]], out: [["provogue-desert"], ["provogue-launch"]],
  },
  shaze: {
    title: "Shazé", line: "Sculpture for the home, filmed like cinema", sector: "Lifestyle", years: "2026", engagement: "Retainer",
    overview: "Shazé makes statement pieces for the home. TWC works on its positioning, its campaigns and the short films that give each piece a stage.",
    brief: "A sculpture is easy to photograph and hard to convey. Weight, finish and presence tend to vanish in a product shot.",
    thinking: "Luxury is a matter of attention. One object, one idea, and enough time to look at it properly. The films begin with where a piece comes from and arrive, slowly, at the thing itself.",
    expression: "Horses cross a beach at sunset, the water turns to gold, and the gold becomes the sculpture. Elsewhere a lion takes a room of its own colour, and a closed eye fills the frame.",
    execution: "We set the positioning and identity, plan the quarterly campaigns and launches, and direct AI-assisted production alongside the camera. The work runs from film to social to the store.",
    scope: ["Brand positioning and identity", "Growth strategy", "Quarterly campaigns", "Short films", "AI-assisted production", "Social media", "In-store", "Influencer and performance marketing"],
    colour: ["#1a0d04", "#fff"], cover: "film-reel-shaze", film: "reel-shaze", tall: true,
    lead: [["film:shaze-legacy", "film:shaze-bundi"]], films: [["film:shaze"]], out: [["film:shaze-lion", "film:shaze-bust"]],
  },
  "sula-vineyards": {
    title: "Sula Vineyards", line: "Bringing Indian wine to more Indian tables", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "TWC has worked as part of Sula’s marketing team since 2022, across its wines, its vineyards and the year that runs between them.",
    brief: "Sula is where many Indians meet wine for the first time. It has to welcome someone who has never held a corkscrew without boring someone who owns a decanter.",
    thinking: "Put the wine where life already happens: lunch, a pool, a festival, a second helping. The sun on the label does the recognising, which frees everything around it to change.",
    expression: "Natural light, real tables, food within reach. For Dussehra and Durga Pujo the vineyard itself is redrawn in the language of the festival, so the brand joins the celebration rather than borrowing it.",
    execution: "One team keeps the whole calendar moving: trade and retail, events at the vineyard, social and creators, AI-assisted content and performance. Even an auto-rickshaw had its turn.",
    scope: ["Offline, trade and online creative", "Event creative", "Content", "Social media", "Influencer marketing", "AI content", "Performance marketing"],
    colour: ["#fedc00", "#000"], cover: "vineyard-suns", focus: "50% 60%",
    lead: [["sula-chenin", "sula-toast"], ["sula-tasting"]], board: "board-sula",
    made: [["sula-bottles", "sula-shiraz", "sula-pool"]], out: [["sula-dussehra", "sula-pujo"], ["sula-bubbles", "sula-auto"], ["sula-walk"]],
  },
  bhut: {
    title: "Bhut by SPRIG", line: "A hot sauce that asks who’s possessed", sector: "Food & beverage", years: "2026–present", engagement: "Retainer", client: "SPRIG",
    overview: "Bhut is SPRIG’s range of sauces, chilli oils and seasonings. TWC built its identity and launch, from the skull to the question on the posters.",
    brief: "Hot sauce brands like to shout about heat. SPRIG wanted to talk about flavour, in a voice that could only have come from India.",
    thinking: "Bhut is a chilli. It is also a ghost. In Hindi you can ask who has been possessed today, and suddenly a condiment has a line: Aaj kiska Bhut chadha?",
    expression: "A painted skull, truck-art borders, type cut like street signs and colour turned all the way up. The layouts tilt, tear and interrupt. Good manners were never the point.",
    execution: "The system is a kit of loud parts that can be rearranged without losing its accent. It covers packaging, posters, social and campaign lines, with room for every new flavour to misbehave.",
    scope: ["Brand identity", "Mascot and illustration", "Campaign creative", "Packaging", "Social media", "360° marketing"],
    colour: ["#e5351f", "#fff"], cover: "film-reel-bhut", film: "reel-bhut", tall: true,
    lead: [["bhut-torn", "bhut-paprika"]], made: [["bhut-wall"], ["bhut-skull", "bhut-habanero", "bhut-mango"]], out: [["bhut-unleashed", "bhut-smoky"], ["bhut-flavours", "bhut-wave"]],
  },
  "forbes-w-power": {
    title: "Forbes India W-Power", line: "Giving self-made women the front page", sector: "Events", years: "2025", engagement: "Project",
    overview: "W-Power is the Forbes India programme that recognises self-made women. TWC designed the marketing collateral for its 2025 edition.",
    brief: "The programme brings together many women, several partners and one very well-known masthead. Each needed its due without the page turning into a noticeboard.",
    thinking: "Editorial restraint, event energy. We gave the names and faces the room a magazine would, and let one lilac field hold the partners in order.",
    expression: "Soft violet light, confident serif headlines, portraits with space around them. The W-Power emblem unfolds like a page being opened.",
    execution: "The design moved across web, social, motion and print, so the honourees looked equally considered on a phone and on paper.",
    scope: ["Event marketing collateral", "Social media design", "Logo animation", "Editorial and print design"],
    colour: ["#774b9e", "#fff"], cover: "forbes-magazine", focus: "50% 50%",
    lead: [["forbes-phones"]], board: "board-forbes", films: [["film:forbes", "forbes-laptop"]],
  },
  "k-hospitality": {
    title: "K Hospitality", line: "Eight restaurants, none of them alike", sector: "Hospitality", years: "2023–present", engagement: "Project", client: "K Hospitality",
    overview: "K Hospitality runs restaurants and food courts. TWC has worked on eight of its names: Momo Land, Buns & Slices, Desi Streat, Around the Globe, China South, Copper Grillhouse, Copper Chimney Malaysia and British Brewing Company.",
    brief: "In a food court, a brand has about a second and a half. It is read sideways, from a distance, by someone holding a tray.",
    thinking: "Neighbours should not look like relatives. Each restaurant starts from its own food and its own temperament, then has to survive the smallest thing it will ever be printed on.",
    expression: "A noodle bowl with a face. A burger drawn in neon. Red booths, painted walls, cups that tell jokes. The characters came first and the rules followed.",
    execution: "Across the group the work covers logos and palettes, naming, interiors, menus, packaging, uniforms and social templates. The scope changes with each restaurant. The attention does not.",
    scope: ["Naming", "Logo and palette", "Interiors and signage", "Menus", "Packaging", "Uniforms", "Social media templates"],
    colour: ["#f9f7f2", "#000"], cover: "buns-interior", discs: true,
    lead: [["china-mascots"], ["buns-board"]], made: [["china-box", "china-bags"], ["k-buns-neon", "k-china-noodles", "k-china-room"], ["k-buns-boxes", "k-china-apron"]], out: [["k-momo-poster", "k-desi-counter"], ["k-copper-front"]],
  },
  "china-south": {
    title: "China South", line: "A noodle bowl with opinions", sector: "Hospitality", years: "2023–present", engagement: "Project", client: "K Hospitality",
    overview: "China South serves Indo-Chinese food, fast and hot. TWC designed the identity around one small, very satisfied character.",
    brief: "Indo-Chinese is India’s comfort food, but its restaurants tend to share a wardrobe. China South wanted a face of its own.",
    thinking: "Start with the pleasure rather than the place. The brand mark is someone enjoying a bowl of noodles, chopsticks still in their hair.",
    expression: "Five flat colours, one continuous line and a wordmark built like a street sign. The mascot can be tiny on a cap or fill an entire wall.",
    execution: "We carried it through menus, uniforms, takeaway boxes, bags and digital templates. Hot food inside, as the box says.",
    scope: ["Logo and palette", "Mascot", "Menus", "Uniforms", "Packaging", "Digital templates"],
    colour: ["#fedc00", "#000"], cover: "film-reel-china", film: "reel-china", tall: true,
    lead: [["china-box", "china-bags"]], made: [["china-pattern", "china-menu"], ["china-uniform"]], out: [["china-fortune", "k-china-room", "k-china-noodles"]],
  },
  otherside: {
    title: "Otherside Whiskey", line: "Whisky for people who take the long way round", sector: "Alco-bev", years: "2025", engagement: "Retainer",
    overview: "Otherside is an Indian whiskey with little interest in armchairs. TWC worked on its launch campaign, its place in the bar and the things worth keeping afterwards.",
    brief: "Whisky advertising has a favourite room: leather, firelight, an older man. A new Indian label needed another way in.",
    thinking: "Take it outside. The name suggests a crossing, so the campaign follows someone who has already left, bottle in hand, and never quite shows you where they are going.",
    expression: "Hard daylight, dense green, an empty beach. Faces stay out of frame. What you see is a pour, a grip, a back turned to the camera.",
    execution: "The launch ran through campaign and social, trade point of sale and gifts with purchase. The merchandise was designed to be worn on an ordinary Tuesday, which is the only real test of it.",
    scope: ["Launch campaign", "Trade point of sale", "Gifts with purchase", "Merchandise", "Social media"],
    colour: ["#141210", "#fff"], cover: "os-pour-wide", focus: "50% 50%",
    lead: [["os-walk", "os-tee"]], made: [["os-bag", "os-tree", "os-beach"]], out: [["os-pour", "os-detail"]],
  },
  zomato: {
    title: "Zomato", line: "Every city, in its own appetite", sector: "Food & beverage", years: "2025", engagement: "Project",
    overview: "Zomato wanted its offers seen inside restaurants across Maharashtra. TWC designed the campaign and managed printing, distribution and placement.",
    brief: "National offers rarely sound as though they were meant for Sangli. This one had to, and then it had to physically get there.",
    thinking: "Keep the layout still and let the language travel. Each city got a line that knew what it liked to eat, inside a frame that could be turned around quickly.",
    expression: "Zomato red, food in close-up, a promo code you can read while standing. From misal pav to midnight munchies, the copy does the local work.",
    execution: "Flyers, standees, posters and table cards were printed, sent out and placed city by city.",
    scope: ["Campaign creative", "Regional copy", "Print production", "Distribution and placement"],
    colour: ["#cb202d", "#fff"], cover: "zomato-flyer", focus: "50% 45%", board: "board-zomato", out: [["zomato-posters"]],
  },
  sprig: {
    title: "SPRIG", line: "Ingredients worth slowing down for", sector: "Food & beverage", years: "2022–present", engagement: "Retainer",
    overview: "SPRIG makes extracts, seasonings and sauces for people who read the recipe twice. TWC handles its marketing in full, from label to listing.",
    brief: "Vanilla, saffron and cardamom all look modest in a jar. Online, where the lid stays shut, the difference between good and very good is invisible.",
    thinking: "Get closer. If you cannot smell the saffron, you should at least be able to count the threads.",
    expression: "Macro photography, low light and one ingredient at a time, followed by the dish it was meant for. The jar arrives last, once you already want it.",
    execution: "That look runs through packaging, shoots, reels, social, paid media and Amazon pages, so the range is recognisable wherever someone happens to be hungry.",
    scope: ["Packaging design", "Brand campaigns", "Social media", "Performance marketing", "Influencer marketing", "Amazon A+ content", "Photo and video shoots"],
    colour: ["#8a5a22", "#fff"], cover: "sprig-jars", focus: "30% 50%",
    lead: [["sprig-cake", "sprig-pancakes"]], board: "board-sprig", films: [["film:sprig-saffron", "film:sprig-cardamom", "film:sprig-sauce"]],
  },
  fujifilm: {
    title: "Fujifilm", line: "Print for people who notice everything", sector: "Technology", years: "2026–present", engagement: "Retainer", client: "Fujifilm Professional Cameras",
    overview: "TWC is the creative agency for Fujifilm Professional Cameras’ offline work: in store, in newspapers and in the trade.",
    brief: "Photographers are a demanding audience for a poster. They will see the kerning. For Spectrum, a photography event, the boards also had to get them moving.",
    thinking: "Fujifilm is loved for its colour, so we let colour carry the instruction. One board, one task, nothing competing with the camera already in your hand.",
    expression: "A border of swatches around calm white, borrowed from the pleasure of a contact sheet. Frame a Friend, Spot the X-T30 III, Vlog the Vibe, Treasure Hunt.",
    execution: "The boards sent visitors out to shoot, film and look for clues. The same discipline goes into the store, press and trade material we make through the year.",
    scope: ["In-store collateral", "Newspaper advertising", "Trade material", "Event collateral", "Activity design and copy"],
    colour: ["#ffffff", "#000"], cover: "fuji-row", whole: true,
    made: [["fuji-frame", "fuji-spot"], ["fuji-vlog", "fuji-hunt"]],
  },
  "the-haven": {
    title: "The Haven by Sula", line: "The art of being left alone", sector: "Hospitality", years: "2022–present", engagement: "Retainer", client: "Sula Vineyards",
    overview: "The Haven is a Sula stay with a lake on one side and very little noise on the other. TWC designed its identity and markets it through the year.",
    brief: "Every resort promises escape. The Haven needed to say something quieter, and then not talk over it.",
    thinking: "Name the small things. A chilled glass, an open sky, a meal that runs long. If the details are right, nobody needs to be told to relax.",
    expression: "Grapes under an arch, a handwritten name, and three colours taken from the hills, the clay and the linen. The films keep the camera almost still.",
    execution: "It appears on door hangers, key cards, notebooks and bags, and in the campaigns that fill the rooms, including the weddings that take over the lawn.",
    scope: ["Logo and palette", "In-room collateral", "Signage", "Stationery", "Content and social media", "Wedding campaigns"],
    colour: ["#0f5a47", "#fff"], cover: "hav-poolbar", focus: "50% 60%",
    lead: [["hav-suite"], ["haven-table", "hav-fruit"]], made: [["haven-colours"], ["haven-room"], ["haven-stationery"]],
    films: [["film:haven", "haven-lobby"]], out: [["hav-lakeview", "hav-guests"], ["hav-dining"]],
  },
  "the-source": {
    title: "The Source at Sula", line: "Everything a guest sees, down to the room key", sector: "Hospitality", years: "2022–present", engagement: "Retainer",
    overview: "The Source is Sula’s vineyard resort in Nashik. TWC handles its marketing and the design a guest meets on the property.",
    brief: "A guest forms an opinion of a hotel long before check-in and keeps revising it until check-out. Both ends of that journey needed the same hand.",
    thinking: "The building already has a story: a yellow tower, tiled roofs, vines to the horizon. We let the architecture set the tone and kept the design in its shade.",
    expression: "Engraved lines, warm paper, wine-country colour. Photography lets the hills take up most of the picture, because they do.",
    execution: "Menus, room keys, stationery and signs on the property. Content, creators and performance marketing away from it.",
    scope: ["In-room collateral", "Menus", "Property signage", "Content and social media", "Influencer marketing", "Performance marketing"],
    colour: ["#2f5a2b", "#fff"], cover: "src-estate", focus: "50% 50%",
    lead: [["src-gazebo"], ["source-arch", "src-balcony"]], board: "board-sourceresort", out: [["source-green"]],
  },
  "beyond-by-sula": {
    title: "Beyond by Sula", line: "A lake, a few villas and nowhere to be", sector: "Hospitality", years: "2022–present", engagement: "Retainer",
    overview: "Beyond is Sula’s lakeside resort. TWC runs its content, social media and performance marketing, and designs the print guests find on arrival.",
    brief: "Beyond is small, modern and a little hidden. That is the appeal. It is also the difficulty.",
    thinking: "Sell the hours instead of the amenities. Waking to a lake, a swim before dinner, the walk that has no destination.",
    expression: "Long horizons, natural sound, two people and not much else. The architecture sits low in the frame, as it does on the land.",
    execution: "Films and social bring people to the booking page. Menus, welcome notes and in-room pieces take over once they have put down their bags.",
    scope: ["In-room collateral", "Menus", "Content and social media", "Influencer marketing", "Performance marketing"],
    colour: ["#1f5f6e", "#fff"], cover: "beyond-lake", focus: "50% 55%",
    lead: [["beyond-table"]], board: "board-beyond", films: [["film:beyond", "beyond-sunset"]],
  },
  "domaine-sula": {
    title: "Domaine Sula", line: "Wine country, on Bengaluru’s side of the map", sector: "Hospitality", years: "2022–present", engagement: "Retainer", client: "Sula Vineyards",
    overview: "Domaine Sula is the brand’s home in Karnataka: a winery, a tasting room and a terrace among the palms. TWC markets it as part of its work for Sula.",
    brief: "Nashik has the reputation. Domaine Sula had to give Bengaluru a reason to think of wine country as a day out rather than a flight.",
    thinking: "Do not present it as a smaller Nashik. The light is different, the trees are different, and the bar is blue.",
    expression: "Painted walls, coconut palms and barrels in the half-dark. The content follows the visit in order, from first tasting to last look at the view.",
    execution: "We produce content and social media, work with creators and run performance marketing for tours, tastings and long lunches.",
    scope: ["Content", "Social media", "Influencer marketing", "Performance marketing", "On-site creative"],
    colour: ["#123d5a", "#fff"], cover: "dom-mural", focus: "50% 60%",
    lead: [["dom-toast", "dom-barrels"]], made: [["domaine-bar", "dom-terrace"]],
  },
  thesourcewines: {
    title: "The Source wines", line: "The quieter label on the table", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "The Source is Sula’s more classical label. TWC looks after its campaigns, its place in the shop and the objects that go home with it.",
    brief: "The Source shares a vineyard with one of the most recognisable wine brands in India. It needed company manners of its own.",
    thinking: "Speak more softly and in more languages. A Moscato for Mumbai should sound like Maharashtra; the same bottle in Bengaluru should sound like Karnataka.",
    expression: "Late light, linen, one glass already poured. City skylines sit behind the bottle and the headline belongs to the people who live there.",
    execution: "Regional campaigns, festive gifting, shelf displays, bar pieces and tote bags, with content and performance marketing running underneath.",
    scope: ["Campaign creative", "Trade marketing and retail display", "Gifting", "Content and social media", "Influencer marketing", "Performance marketing"],
    colour: ["#d9cbb0", "#000"], cover: "sw-sauvignon", pair: "sw-rose",
    lead: [["sourcewines-basket"]], board: "board-sourcewines", made: [["sw-diwali", "sw-sparkle"], ["sourcewines-totes"]], out: [["sw-moscato", "sw-karnataka"]],
  },
  rasa: {
    title: "RĀSĀ", line: "A red that takes its time", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "RĀSĀ is Sula’s premium label. TWC keeps its world dark, slow and deliberate, in campaigns, content and gifting.",
    brief: "At the top of a range, more decoration usually means less confidence. RĀSĀ had to feel special without explaining why.",
    thinking: "Give the bottle an evening instead of an audience. A chapter, a chair, a second glass.",
    expression: "Low sun, deep reds, folds of silk. The label is small and the space around it is generous.",
    execution: "The mood holds across content, regional campaigns and festive gifting, with creators and performance marketing in support.",
    scope: ["Creative", "Content", "Social media", "Gifting", "Influencer marketing", "Performance marketing"],
    colour: ["#2b0a12", "#fff"], cover: "rasa-read", pair: "rasa-silk", made: [["rasa-bottles"]], out: [["rasa-syrah", "rasa-gift"]],
  },
  "york-winery": {
    title: "York Winery", line: "Fine wine and good times, in that order or not", sector: "Alco-bev", years: "2022–present", engagement: "Retainer",
    overview: "York is a boutique winery in Nashik and part of the Sula family. TWC looks after its creative, content and social media.",
    brief: "York sits near a much larger neighbour. Its size is the best thing about it, and the work had to make that plain.",
    thinking: "Behave like the friend with the smaller house and the better parties. The tone is relaxed and the wine is taken seriously.",
    expression: "Bright plates, purple ice buckets, a painted roof you can see from the hill. Colour that belongs to York and nobody else in the valley.",
    execution: "We make the content, run the social media, work with creators and manage performance marketing through the season.",
    scope: ["Creative", "Content", "Social media", "Influencer marketing", "Performance marketing"],
    colour: ["#2a1d18", "#fff"], cover: "york-roof", focus: "50% 60%", lead: [["york-letters"]], made: [["york-table", "york-cellar"]],
  },
  naar: {
    title: "Naar", line: "The Himalayas, one plate at a time", sector: "Hospitality", years: "2024–25", engagement: "Project, completed",
    overview: "Naar is chef Prateek Sadhu’s restaurant near Kasauli, built around the food of the Himalayas. TWC worked on its social media and editing.",
    brief: "Most people will meet Naar on a screen, a long way from the mountain. The feed had to carry some of the altitude.",
    thinking: "Stay out of the kitchen’s way. Show the hands, the fire, the produce and the weather, and resist describing any of it twice.",
    expression: "Dark interiors, cold light, plates shown at the speed they deserve. Collaborations with visiting chefs were given the same calm.",
    execution: "We planned, designed and edited social content through 2024 and 2025.",
    scope: ["Social media", "Editing", "Content design"],
    colour: ["#1d2a26", "#fff"], cover: "naar-kitchen", focus: "50% 40%", board: "board-naar", out: [["naar-grid", "naar-maz"]],
  },
  space: {
    title: "Space Coffee", line: "Indian coffee leaves the atmosphere", sector: "Food & beverage", years: "2023", engagement: "Project, completed",
    overview: "Space sells Indian speciality coffee in capsules and dip bags. TWC created the identity, the logo and a packaging system that takes the name literally.",
    brief: "Capsules are small, identical and usually Italian. Space arrived with a very good name and a blank box.",
    thinking: "If the name is Space, commit. Each blend became a mission with a number, a colour and a mood.",
    expression: "Cosmic Craze. Hyperdrive. Red light, white boxes, cinematic landscapes, and technical type that could pass for flight instructions.",
    execution: "The system runs from capsule sleeves to dip-bag cartons and gives new blends somewhere to land.",
    scope: ["Brand identity", "Logo", "Packaging"],
    colour: ["#5b0f12", "#fff"], cover: "space-craze", pair: "space-boxes", lead: [["space-hyperdrive", "space-capsules"]], board: "board-space",
  },
  "estate-monkeys": {
    title: "Estate Monkeys", line: "Serious beans, unserious monkey", sector: "Food & beverage", years: "2023", engagement: "Project, completed",
    overview: "Estate Monkeys sells coffee straight from the estate. TWC created its identity, logo and packaging.",
    brief: "Speciality coffee had started to look alike: kraft paper, thin type, a mountain. The estate had more personality than that.",
    thinking: "Every plantation has monkeys, and they know when the fruit is ripe. That made one of them the obvious spokesperson.",
    expression: "A monkey in glasses, type that refuses to sit still, and stamps that look as if they were applied at speed.",
    execution: "Logo, pouches, boxes and stickers, all built to be spotted from the wrong end of an aisle.",
    scope: ["Brand identity", "Logo", "Packaging"],
    colour: ["#f47a20", "#000"], cover: "estate-cherries", focus: "50% 50%", lead: [["estate-pouch", "estate-bag"]], board: "board-estate",
  },
  DSG: {
    title: "DSG Consumer Partners", line: "An annual meeting worth attending", sector: "Events", years: "2025–26", engagement: "Annual project",
    overview: "DSG Consumer Partners backs consumer brands. TWC designs and helps produce its annual meeting, from the stage to the content that leaves the room.",
    brief: "Investors, founders and a full day of presentations. The room had to feel as lively as the brands inside it.",
    thinking: "Treat the portfolio as the exhibition. Every company gets a place to be seen, and the stage ties them together.",
    expression: "A strong red mark, clean structures and booths with their own character. The set reads clearly from the back row and in a photograph.",
    execution: "We handled the collateral, set and booth design, production and event content.",
    scope: ["Event marketing collateral", "Stage and booth design", "Production", "Content creation"],
    colour: ["#111111", "#fff"], cover: "dsg-stage", whole: true, lead: [["dsg-entrance"]], board: "board-dsg",
  },
  vliv: {
    title: "VLIV", line: "Student living that parents sign off and students move into", sector: "Real estate", years: "2025", engagement: "Retainer",
    overview: "VLIV is student accommodation in Greater Noida. TWC created its identity and the campaign voice that speaks to two audiences at once.",
    brief: "The person who pays wants to hear about safety. The person who moves in wants to hear about anything else. One brand had to satisfy both.",
    thinking: "Say it in the same breath. Checked by Mom. Loved by You. The tension between the two was the most honest thing about the category.",
    expression: "The V becomes a location pin, and the pin becomes a key ring, a window and a frame for the photography. Blue brings the trust and green brings the noise.",
    execution: "The identity stretches from social to hoardings, metro livery and merchandise, with a mascot and AI-assisted content along for the ride.",
    scope: ["Brand identity", "Mascot", "Social media", "Outdoor and metro advertising", "Merchandise", "AI content"],
    colour: ["#04408c", "#fff"], cover: "vliv-logos", whole: true, lead: [["vliv-mom"]], made: [["vliv-pins"]], out: [["vliv-vibe", "vliv-meals"]],
  },
  zealo: {
    title: "Zealo", line: "Mithai, with the refined sugar edited out", sector: "Food & beverage", years: "2025", engagement: "Retainer",
    overview: "Zealo makes Indian sweets without refined sugar. TWC refreshed the brand and carried it through content, commerce and print.",
    brief: "Healthy sweets tend to look like medicine and traditional ones like a wedding. Zealo belongs somewhere between the two.",
    thinking: "Keep the ceremony, lose the clutter. A sweet can be modern and still feel as though it came from someone’s home.",
    expression: "Bright red, fine gold lines and motifs drawn from lanterns, flowers and jaali. Each sweet is photographed alone on its own colour, like a small jewel.",
    execution: "The refresh covered shoots, social content, performance marketing, a brochure and designs for the online shop.",
    scope: ["Brand refresh", "Social media", "Performance marketing", "Shoots and content", "Brochure", "Online shop design"],
    colour: ["#ef1a1f", "#fff"], cover: "zealo-promise", whole: true, lead: [["zealo-barfi", "zealo-cookie"]], made: [["zealo-nuts", "zealo-rose", "zealo-kaju"]],
  },
  "short-story": {
    title: "Short Story", line: "A label that gets to the point", sector: "Alco-bev", years: "2025", engagement: "Retainer",
    overview: "Short Story makes spirits with a literary name and a plain manner. TWC worked on its label designs.",
    brief: "A label has the length of a glance to say who made the bottle, what is in it and whether you would like them.",
    thinking: "Edit. The name is an instruction as much as a brand.",
    expression: "Heavy black type, clear glass and a single wash of colour that shifts as the bottle turns.",
    execution: "Designed to hold its own on a crowded bar, and on a pool table at one in the morning.",
    scope: ["Label design"],
    colour: ["#06400f", "#fff"], cover: "ss-table", pair: "ss-break", focus: "95% 50%", made: [["ss-label"]],
  },
  mymoveabroad: {
    title: "MyMoveAbroad", line: "A steadier hand for a very big move", sector: "Technology", years: "2025", engagement: "Project",
    overview: "MyMoveAbroad helps people relocate from one country to another. TWC rebranded it and designed its website and collateral.",
    brief: "Moving country is exciting in the abstract and mostly paperwork in practice. The brand had to hold on to the first while making sense of the second.",
    thinking: "Reassurance comes before inspiration. The identity should feel like the person who has done this before and remembered to bring a pen.",
    expression: "A swan, for distance covered without visible effort. Calm blues hold the detail and one orange marks the next step.",
    execution: "We delivered the logo, palette, typography and layout system, then applied them to the website and collateral.",
    scope: ["Rebrand", "Logo and guidelines", "Website", "Collateral"],
    colour: ["#30465b", "#fff"], cover: "mma-cover", whole: true, lead: [["mma-lockups"]], made: [["mma-swan", "mma-place"], ["mma-palette"]],
  },
  "buns-and-slices": {
    title: "Buns & Slices", line: "An old favourite on its first day", sector: "Hospitality", years: "2024", engagement: "Project", client: "K Hospitality",
    overview: "Buns & Slices does burgers and pizza. TWC designed the identity and took it all the way to the tiles.",
    brief: "A new burger place has to feel familiar before anyone has eaten there.",
    thinking: "Borrow the warmth of a diner and leave the nostalgia. The jokes are current even if the booths are red.",
    expression: "A cheerful burger with legs, chunky lettering, neon, and one confident red doing most of the work.",
    execution: "Naming, logo, interior graphics, uniforms, menus and packaging. The cups have the best lines.",
    scope: ["Naming", "Logo and palette", "Interior graphics", "Menus", "Packaging", "Uniforms"],
    colour: ["#dd1f35", "#fff"], cover: "buns-board", whole: true, lead: [["buns-interior", "k-buns-neon"]], made: [["k-buns-boxes", "k-buns-cups"], ["k-buns-fries"]],
  },
  momoland: {
    title: "Momo Land", line: "All aboard for dumplings", sector: "Hospitality", years: "2024", engagement: "Project", client: "K Hospitality",
    overview: "Momo Land is a quick-service brand built around momos. TWC created its identity, from the name to the box.",
    brief: "Momos are sold on every other corner in India, usually without a name over the door. Momo Land wanted to be the one you could ask for.",
    thinking: "Give the snack a destination. Once it was a land, it could have posters, transport and its own sense of adventure.",
    expression: "Deep red, round letterforms and a dumpling with places to go. Get onboard a saucy ride, says the poster.",
    execution: "Name, logo, palette, interior graphics, menus, packaging and social templates.",
    scope: ["Naming", "Logo and palette", "Interior graphics", "Menus", "Packaging", "Social media templates"],
    colour: ["#d3202b", "#fff"], cover: "momoland", whole: true, out: [["k-momo-poster"]],
  },
};

/** The nine projects on the homepage, in order. */
export const homeFeatured = ["sula-fest", "game-on", "paul-and-mike", "provogue", "shaze", "sula-vineyards", "bhut", "forbes-w-power", "k-hospitality"];
/** Photo behind the client's logo on the work grid, where the case cover is not the best choice. `dim` darkens busy or pale photos further. */
export const tilePhotos: Record<string, { image: string; focus?: string; dim?: number }> = {
  "sula-fest": { image: "fest-main" },
  "game-on": { image: "go-group", focus: "50% 30%" },
  "paul-and-mike": { image: "hero-pm", focus: "40% 50%" },
  provogue: { image: "prov-group" },
  shaze: { image: "film-shaze-legacy", focus: "50% 30%" },
  "sula-vineyards": { image: "sula-toast", focus: "50% 30%" },
  bhut: { image: "film-reel-bhut", dim: 0.68 },
  "k-hospitality": { image: "buns-interior" },
  "china-south": { image: "china-box" },
  "buns-and-slices": { image: "buns-board", dim: 0.74 },
  "forbes-w-power": { image: "forbes-magazine", dim: 0.72 },
  fujifilm: { image: "fuji-row", dim: 0.76 },
  sprig: { image: "film-sprig-saffron", focus: "50% 70%" },
  otherside: { image: "os-walk", focus: "50% 75%" },
  "short-story": { image: "ss-break", focus: "50% 60%" },
  thesourcewines: { image: "sw-rose", focus: "50% 20%" },
  rasa: { image: "rasa-read", focus: "50% 60%" },
  "york-winery": { image: "york-table" },
  "the-haven": { image: "hav-lakeview", focus: "50% 80%" },
  vliv: { image: "vliv-pins", dim: 0.66 },
  zealo: { image: "zealo-barfi" },
  mymoveabroad: { image: "mma-bird", dim: 0.66 },
  "estate-monkeys": { image: "estate-cherries" },
  DSG: { image: "dsg-stage", focus: "50% 50%" },
};
/** Covers that already carry the client's logo. */
export const logoInCover = new Set(["momoland"]);
export const workOrder = ["sula-fest", "game-on", "paul-and-mike", "provogue", "shaze", "sula-vineyards", "bhut", "forbes-w-power", "k-hospitality", "otherside", "sprig", "china-south", "fujifilm", "the-haven", "zomato", "rasa", "naar", "thesourcewines", "the-source", "vliv", "beyond-by-sula", "space", "domaine-sula", "DSG", "york-winery", "estate-monkeys", "zealo", "short-story", "buns-and-slices", "mymoveabroad", "momoland"];
