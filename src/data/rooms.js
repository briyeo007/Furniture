// Inspiration gallery. `spots` are product positions in percent of the image,
// projected from the same 3D scenes the pictures were rendered from.
export const ROOM_TYPES = ["Living Room", "Bedroom", "Dining Room", "Small Spaces"];

export const ROOMS = [
  {
    id: "living-japandi", type: "Living Room", title: "Morning, before anyone is up", image: "rooms/living-japandi",
    alt: "Pale living room with an oak daybed, slatted low table and glowing lantern",
    text: "Everything sits low, so the wall becomes the largest and calmest thing in the room.",
    spots: { "sora-daybed": [37, 66], "nori-low-table": [36, 81], "tomo-lantern": [67, 59], "kiri-slatted-cabinet": [84, 61], "kumo-armchair": [83, 77] },
  },
  {
    id: "bedroom-midcentury", type: "Bedroom", title: "Rust, olive, walnut", image: "rooms/bedroom-midcentury",
    alt: "Warm bedroom with a walnut spindle bed, rust throw and leather lounge chair",
    text: "Three earthy colours, each used twice. That is the whole scheme.",
    spots: { "palmer-bed": [46, 59], "sol-nightstand": [23, 64], "dune-table-lamp": [23, 46], "ines-lounge-chair": [90, 62] },
  },
  {
    id: "dining-japandi", type: "Dining Room", title: "A table for long dinners", image: "rooms/dining-japandi",
    alt: "Oval walnut dining table with six pale chairs under three dome pendants",
    text: "Staggered pendants draw the eye up and give a plain wall something to do.",
    spots: { "linden-dining-table": [42, 64], "tala-dining-chair": [26, 78], "pim-pendant": [42, 24], "kiri-slatted-cabinet": [82, 65] },
  },
  {
    id: "photo-ochre-lounge", type: "Living Room", title: "Ochre against timber", image: "photos/photo-ochre-lounge",
    alt: "Lounge with ochre armchairs, a tan leather sofa and a dark coffee table",
    text: "Mismatched seating works when the undertones agree.", credit: { by: "Dan Gold", url: "https://commons.wikimedia.org/wiki/File:Casual_Meeting_Room_(Unsplash).jpg" },
  },
  {
    id: "living-traditional", type: "Living Room", title: "The sage room", image: "rooms/living-traditional",
    alt: "Panelled sage-grey living room with a charcoal loveseat and black bookcase",
    text: "Panelling painted in one deep colour feels rich without feeling formal.",
    spots: { "wren-loveseat": [40, 64], "nori-low-table": [39, 83], "colby-bookcase": [80, 48], "sol-nightstand": [17, 71], "dune-table-lamp": [16, 55], "kumo-armchair": [85, 77] },
  },
  {
    id: "photo-round-table", type: "Dining Room", title: "Breakfast in the corner", image: "photos/photo-round-table",
    alt: "Round white table with two dark chairs beside a sunny window with plants",
    text: "A round table and a bright window turn an awkward corner into the best seat.", credit: { by: "Nirzar Pangarkar", url: "https://commons.wikimedia.org/wiki/File:Round_table_in_a_bright_room_(Unsplash).jpg" },
  },
  {
    id: "bedroom-japandi", type: "Bedroom", title: "Close to the ground", image: "rooms/bedroom-japandi",
    alt: "Calm bedroom with a low oak platform bed and paper lantern",
    text: "A low bed makes an ordinary ceiling feel generous.",
    spots: { "mori-platform-bed": [48, 62], "sol-nightstand": [24, 60], "tomo-lantern": [11, 50] },
  },
  {
    id: "reading-corner", type: "Small Spaces", title: "Two square metres of quiet", image: "rooms/reading-corner",
    alt: "Reading corner with an ivory tub chair, open shelf and lantern",
    text: "One chair, one light, one surface. A reading corner needs nothing else.",
    spots: { "kumo-armchair": [38, 71], "arlo-open-shelf": [73, 49], "tomo-lantern": [19, 56], "sol-nightstand": [58, 78] },
  },
  {
    id: "dining-traditional", type: "Dining Room", title: "Black on cream", image: "rooms/dining-traditional",
    alt: "Cream panelled dining room with a black trestle table and ladder-back chairs",
    text: "Dark silhouettes against a pale wall do the work of decoration.",
    spots: { "harrow-dining-table": [52, 60], "ashby-dining-chair": [38, 76], "colby-bookcase": [75, 41] },
  },
  {
    id: "photo-side-table", type: "Small Spaces", title: "Just enough", image: "photos/photo-side-table",
    alt: "Tree-stump side table with hairpin legs beneath a white wall lamp",
    text: "A wall light frees the table for the book you are actually reading.", credit: { by: "Atilla Taskiran", url: "https://commons.wikimedia.org/wiki/File:Living_room_furniture_(Unsplash).jpg" },
  },
  {
    id: "living-soft", type: "Living Room", title: "All the creams", image: "rooms/living-soft",
    alt: "Cream living room with a bouclé sofa, travertine table and tall branches",
    text: "One colour, many textures: bouclé, stone, linen, ash and plaster.",
    spots: { "halden-sofa": [43, 65], "orsa-coffee-table": [42, 82], "arlo-open-shelf": [86, 49], "kumo-armchair": [87, 77] },
  },
  {
    id: "photo-reading-room", type: "Small Spaces", title: "A wall of books", image: "photos/photo-reading-room",
    alt: "Lit wooden bookcase on a dark wall in a reading room",
    text: "Light the shelves, not the room, and the books become the view.", credit: { by: "Samuel Zeller", url: "https://commons.wikimedia.org/wiki/File:Reading_room_(Unsplash).jpg" },
  },
  {
    id: "bedroom-traditional", type: "Bedroom", title: "In matching pairs", image: "rooms/bedroom-traditional",
    alt: "Symmetrical bedroom with a channelled headboard, two lamps and two nightstands",
    text: "Two lamps, two tables, two pictures. Symmetry is the simplest way to look rested.",
    spots: { "elden-upholstered-bed": [51, 60], "sol-nightstand": [25, 64], "dune-table-lamp": [25, 47] },
  },
  {
    id: "entry", type: "Small Spaces", title: "First thing you see", image: "rooms/entry",
    alt: "Entryway with a walnut sideboard, ceramic lamp and black chair",
    text: "A bowl for keys, a lamp on a timer and a chair for taking off your shoes.",
    spots: { "fenn-sideboard": [48, 72], "dune-table-lamp": [34, 49], "ashby-dining-chair": [81, 69] },
  },
  {
    id: "living-midcentury", type: "Living Room", title: "Conversation pit, no pit", image: "rooms/living-midcentury",
    alt: "Mid-century living room with two leather lounge chairs and a walnut sideboard",
    text: "Two chairs facing each other will always start more conversations than a sofa facing a screen.",
    spots: { "fenn-sideboard": [46, 64], "dune-table-lamp": [57, 46], "ines-lounge-chair": [84, 66], "orsa-coffee-table": [48, 84] },
  },
  {
    id: "photo-tufted-sofa", type: "Living Room", title: "Grey sofa, bright cushions", image: "photos/photo-tufted-sofa",
    alt: "Tufted grey sofa with teal cushions in front of a bright window",
    text: "A neutral sofa earns its keep: change the cushions and the room changes too.", credit: { by: "Nathan Fertig", url: "https://commons.wikimedia.org/wiki/File:Cat_with_window_in_wooster_(Unsplash).jpg" },
  },
];
