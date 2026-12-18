// Fictional catalogue. Every piece was designed for this portfolio project;
// names, descriptions, prices and dimensions are examples, not real offers.
// Dimensions (cm, W x D x H) are measured from the 3D models in tools/renderer.

export const CATEGORIES = ["Sofas", "Chairs", "Tables", "Storage", "Beds", "Lighting"];

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

export const PRODUCTS = [
  {
    slug: "marlowe-sofa", name: "Marlowe Sofa", category: "Sofas", style: "mid-century", price: 1890, dims: [216, 85, 83],
    blurb: "Three button-tufted seats on a floating walnut deck.",
    description: "Marlowe starts with a single walnut platform and lets everything else rest on it. The tapered legs sit inboard of the corners, so the ochre cushions appear to hover a hand's width above the floor.",
    materials: ["Walnut frame", "Cotton velvet in ochre", "Feather-wrapped foam"], finish: "Ochre / walnut",
    care: "Brush the velvet in one direction with a soft clothes brush. Keep walnut out of direct sun.",
    alts: ["Ochre three-seat sofa with walnut base, angled view", "Marlowe sofa seen from the opposite side", "Close view of the velvet arm and tufted back cushion"],
  },
  {
    slug: "kumo-armchair", name: "Kumo Armchair", category: "Chairs", style: "soft-minimal", price: 840, dims: [85, 82, 64],
    blurb: "A low bouclé tub chair with a wraparound back.",
    description: "Kumo, the Japanese word for cloud, is one curved band wrapped around one thick cushion. The recessed plinth keeps the shape light and lets the chair face any direction in a room.",
    materials: ["Wool-blend bouclé in ivory", "Moulded foam shell", "Blackened timber plinth"], finish: "Ivory",
    care: "Vacuum weekly on low suction. Lift loose loops with scissors, never pull them.",
    alts: ["Ivory bouclé tub armchair on a dark plinth", "Kumo armchair seen from the side", "Close view of the curved bouclé arm"],
  },
  {
    slug: "fenn-sideboard", name: "Fenn Sideboard", category: "Storage", style: "mid-century", price: 1420, dims: [170, 45, 76],
    blurb: "Two doors, three drawers and small brass pulls.",
    description: "Fenn is a long, quiet box with an even rhythm across its front. The drawers sit in the middle where you reach most often, with deep cupboards on either side for the things you don't.",
    materials: ["Walnut veneer", "Solid walnut legs", "Brushed brass pulls"], finish: "Walnut",
    care: "Dust along the grain and oil once a year.",
    alts: ["Walnut sideboard with brass pulls and angled legs", "Front view of the sideboard showing doors and drawers", "Close view of walnut grain and round brass pulls"],
  },
  {
    slug: "sora-daybed", name: "Sora Daybed", category: "Sofas", style: "japandi", price: 1240, dims: [205, 90, 84],
    blurb: "A slatted oak platform for sitting, napping and guests.",
    description: "Sora works as a sofa by day and a single bed by night. A spindle rail holds the cushions in place along the back, and the bolster moves to whichever end you prefer.",
    materials: ["Solid oak", "Linen-blend cover", "Cotton and latex mattress"], finish: "Natural oak / flax",
    care: "Covers unzip for a cool wash. Turn the mattress every season.",
    alts: ["Oak daybed with linen mattress, bolster and cushions", "Sora daybed from the opposite side", "Close view of the oak spindle rail and cushions"],
  },
  {
    slug: "harrow-dining-table", name: "Harrow Dining Table", category: "Tables", style: "modern-traditional", price: 1680, dims: [210, 95, 76],
    blurb: "A trestle table that seats eight without a corner leg in sight.",
    description: "Harrow borrows the oldest table construction there is, two trestles and a stretcher, and draws it with straight modern edges. With no legs at the corners, chairs tuck in anywhere.",
    materials: ["Ebonised ash", "Hardwax oil finish"], finish: "Ebony",
    care: "Use mats under hot dishes. Refresh the oil twice a year.",
    alts: ["Dark trestle dining table", "Harrow dining table from the opposite corner", "Close view of the tabletop edge and trestle"],
  },
  {
    slug: "tomo-lantern", name: "Tomo Lantern", category: "Lighting", style: "japandi", price: 290, dims: [41, 41, 125],
    blurb: "A tall ribbed shade that glows rather than shines.",
    description: "Tomo is made for the corner that the ceiling light never reaches. Fine ribs stretch a paper-like shade into a soft column, held just off the floor by three slim oak rods.",
    materials: ["Washi-style paper shade", "Oak base and rods"], finish: "Warm white / oak",
    care: "Dust with a dry, soft brush. Keep away from humidity.",
    alts: ["Tall ribbed paper floor lantern on an oak base", "Tomo lantern seen from above", "Close view of the ribbed shade and oak rods"],
  },
  {
    slug: "halden-sofa", name: "Halden Sofa", category: "Sofas", style: "soft-minimal", price: 2150, dims: [236, 96, 81],
    blurb: "Generous bouclé volumes with no visible legs.",
    description: "Halden is built from rounded blocks: base, arms, back, cushions. Nothing is sharper than it needs to be. The shadow gap underneath stops all that softness from feeling heavy.",
    materials: ["Wool-blend bouclé in ivory", "Kiln-dried timber frame", "Recessed plinth"], finish: "Ivory",
    care: "Rotate seat cushions monthly and vacuum on low suction.",
    alts: ["Ivory bouclé two-cushion sofa", "Halden sofa from the opposite side", "Close view of the rounded bouclé arm"],
  },
  {
    slug: "ashby-dining-chair", name: "Ashby Dining Chair", category: "Chairs", style: "modern-traditional", price: 260, dims: [46, 50, 95],
    blurb: "A ladder-back classic with the ornament removed.",
    description: "Three back rails, a woven seat and nothing turned or carved. Ashby keeps the upright posture of a country ladder-back and finishes it in near-black, so a row of them reads as a drawing.",
    materials: ["Ebonised ash", "Woven rush-effect seat"], finish: "Ebony / natural rush",
    care: "Wipe spills at once. Keep the woven seat away from radiators.",
    alts: ["Black ladder-back dining chair with woven seat", "Ashby dining chair from the opposite side", "Close view of the woven seat and dark frame"],
  },
  {
    slug: "orsa-coffee-table", name: "Orsa Coffee Table", category: "Tables", style: "soft-minimal", price: 960, dims: [96, 96, 38],
    blurb: "A travertine disc on three stone columns.",
    description: "Orsa is deliberately simple geometry in a material that does the talking. Natural banding runs across the top and down each column, so every angle looks a little different.",
    materials: ["Honed travertine"], finish: "Travertine",
    care: "Use coasters. Blot wine, coffee and citrus straight away.",
    alts: ["Round travertine coffee table on three columns", "Orsa coffee table seen from higher up", "Close view of the travertine edge and banding"],
  },
  {
    slug: "ines-lounge-chair", name: "Ines Lounge Chair", category: "Chairs", style: "mid-century", price: 980, dims: [75, 92, 99],
    blurb: "A reclined walnut frame with saddle-brown cushions.",
    description: "Ines leans back at the angle you were going to slouch into anyway. The open frame shows its joinery from behind, which makes it a good chair for the middle of a room.",
    materials: ["Solid walnut", "Aniline leather in saddle"], finish: "Saddle / walnut",
    care: "Condition the leather twice a year. It will darken with use.",
    alts: ["Walnut lounge chair with saddle leather cushions", "Ines lounge chair from the opposite side", "Close view of the walnut armrest and leather"],
  },
  {
    slug: "kiri-slatted-cabinet", name: "Kiri Slatted Cabinet", category: "Storage", style: "japandi", price: 1180, dims: [110, 42, 100],
    blurb: "Vertical oak slats that hide everything behind them.",
    description: "Thirty-four narrow slats turn two plain doors into texture that changes as the light moves. Kiri is waist height, so the top is free for a lamp, a branch or the day's post.",
    materials: ["Oak slats and veneer", "Blackened steel pulls"], finish: "Natural oak",
    care: "Use a soft brush between slats. Avoid wet cloths.",
    alts: ["Oak cabinet with vertical slatted doors", "Kiri slatted cabinet from the opposite side", "Close view of the oak slats and black pulls"],
  },
  {
    slug: "elden-upholstered-bed", name: "Elden Upholstered Bed", category: "Beds", style: "modern-traditional", price: 1760, dims: [180, 222, 122],
    blurb: "A tall channelled headboard in sand-coloured weave.",
    description: "Elden takes its presence from a full-height headboard divided into nine soft channels. It is comfortable to read against and quiet enough to sit in front of panelling or wallpaper.",
    materials: ["Textured weave in sand", "Timber frame", "Ebonised feet"], finish: "Sand",
    care: "Vacuum the channels with a brush attachment.",
    alts: ["Upholstered bed with a channelled headboard", "Elden bed from the opposite side", "Close view of pillows against the channelled headboard"],
  },
  {
    slug: "vela-arc-lamp", name: "Vela Arc Lamp", category: "Lighting", style: "mid-century", price: 420, dims: [139, 34, 187],
    blurb: "One continuous brass line over a stone foot.",
    description: "Vela puts light above a table without a hole in the ceiling. The slender arc reaches more than a metre from its travertine base and ends in a simple domed shade.",
    materials: ["Brushed brass", "Travertine base"], finish: "Brass",
    care: "Buff with a dry cloth. Leave the patina or polish it, as you like.",
    alts: ["Brass arc floor lamp with a domed shade", "Vela arc lamp from the opposite side", "Close view of the domed brass shade"],
  },
  {
    slug: "nori-low-table", name: "Nori Low Table", category: "Tables", style: "japandi", price: 520, dims: [120, 60, 37],
    blurb: "An oak table with a slatted shelf below.",
    description: "Nori keeps the top clear by giving books and trays a place underneath. Softly rounded corners and a low profile make it easy to live with in small rooms.",
    materials: ["Solid oak", "Matte lacquer"], finish: "Natural oak",
    care: "Wipe with a damp cloth and dry straight away.",
    alts: ["Low oak table with a slatted lower shelf", "Nori low table seen from higher up", "Close view of the table corner and slatted shelf"],
  },
  {
    slug: "colby-bookcase", name: "Colby Bookcase", category: "Storage", style: "modern-traditional", price: 1340, dims: [106, 39, 207],
    blurb: "A tall library bookcase with cupboards at the base.",
    description: "Colby has the plinth, cornice and panelled doors of a fitted bookcase, scaled for homes that don't have a library. The dark interior makes pale ceramics and paperbacks stand out.",
    materials: ["Ebonised ash veneer", "Brass knobs"], finish: "Ebony",
    care: "Fix to the wall and dust the shelves from the top down.",
    alts: ["Tall dark bookcase with two lower doors", "Colby bookcase from the opposite side", "Close view of styled shelves"],
  },
  {
    slug: "tala-dining-chair", name: "Tala Dining Chair", category: "Chairs", style: "japandi", price: 240, dims: [49, 51, 78],
    blurb: "A round seat, a bent rail and four slim legs.",
    description: "Tala uses as little wood as a chair can manage. The curved back rail sits low enough to slide under most tables and supports you just where you lean.",
    materials: ["Solid ash", "Woven seat pad"], finish: "Pale ash",
    care: "Tighten joints once a year. Wipe with a dry cloth.",
    alts: ["Pale ash dining chair with a round seat", "Tala dining chair from the opposite side", "Close view of the curved back rail"],
  },
  {
    slug: "palmer-bed", name: "Palmer Bed", category: "Beds", style: "mid-century", price: 1490, dims: [176, 217, 100],
    blurb: "A spindle headboard on a slender walnut frame.",
    description: "Palmer is mostly air. Nineteen fine spindles form the headboard, so light and wall colour pass straight through, and the angled feet keep the floor visible beneath.",
    materials: ["Solid walnut", "Slatted base"], finish: "Walnut",
    care: "Dust spindles with a soft cloth. Re-tighten bolts after a month.",
    alts: ["Walnut bed with a spindle headboard", "Palmer bed from the opposite side", "Close view of the spindle headboard and pillows"],
  },
  {
    slug: "dune-table-lamp", name: "Dune Table Lamp", category: "Lighting", style: "modern-traditional", price: 180, dims: [40, 40, 58],
    blurb: "A rounded ceramic base with a tapered linen shade.",
    description: "Dune has the proportions of a traditional ginger-jar lamp, without the pattern. The matte glaze is the colour of dry sand and looks best in pairs.",
    materials: ["Matte glazed ceramic", "Linen shade", "Brass stem"], finish: "Sand",
    care: "Use a lint roller on the shade and a damp cloth on the base.",
    alts: ["Ceramic table lamp with a tapered linen shade", "Dune table lamp seen from higher up", "Close view where the ceramic base meets the shade"],
  },
  {
    slug: "linden-dining-table", name: "Linden Dining Table", category: "Tables", style: "mid-century", price: 1260, dims: [187, 96, 76],
    blurb: "An oval walnut top on splayed legs.",
    description: "An oval seats more people than a rectangle of the same length, and nobody gets the corner. Linden's thin top and splayed legs keep it looking light with six chairs around it.",
    materials: ["Walnut veneer top", "Solid walnut legs"], finish: "Walnut",
    care: "Use mats under hot dishes and oil once a year.",
    alts: ["Oval walnut dining table with splayed legs", "Linden dining table seen from higher up", "Close view of the oval walnut edge"],
  },
  {
    slug: "arlo-open-shelf", name: "Arlo Open Shelf", category: "Storage", style: "soft-minimal", price: 690, dims: [122, 34, 179],
    blurb: "Four ash shelves in a thin black frame.",
    description: "Arlo is a frame for other things. The uprights are only two centimetres wide, so it can divide a room without blocking the light, and it looks finished from both sides.",
    materials: ["Ash shelves", "Powder-coated steel"], finish: "Ash / black",
    care: "Wipe the steel with a damp cloth. Keep heavier objects low.",
    alts: ["Open shelf with ash boards and black frame", "Arlo open shelf from the opposite side", "Close view of styled ash shelves"],
  },
  {
    slug: "mori-platform-bed", name: "Mori Platform Bed", category: "Beds", style: "japandi", price: 1380, dims: [210, 226, 80],
    blurb: "A low oak deck with a ledge on every side.",
    description: "Mori means forest. The wide platform extends past the mattress to hold a book or a cup of tea, and the recessed base makes the whole bed seem to float.",
    materials: ["Oak veneer platform", "Solid oak headboard"], finish: "Natural oak",
    care: "Dust weekly and air the mattress when you change the sheets.",
    alts: ["Low oak platform bed with pale linens", "Mori platform bed from the opposite side", "Close view of the oak headboard and linen cushions"],
  },
  {
    slug: "pim-pendant", name: "Pim Pendant", category: "Lighting", style: "soft-minimal", price: 360, dims: [113, 40, 117],
    blurb: "Three matte domes at three different heights.",
    description: "Pim hangs sand, charcoal and clay shades from a single rail. Set at different heights, they light a long table evenly and still look like a sculpture when switched off.",
    materials: ["Spun metal shades", "Brass fittings", "Fabric cord"], finish: "Sand / charcoal / clay",
    care: "Switch off and cool before dusting.",
    alts: ["Trio of dome pendants on a single rail", "Pim pendant from the opposite side", "Close view of the charcoal dome and brass fitting"],
  },
  {
    slug: "wren-loveseat", name: "Wren Loveseat", category: "Sofas", style: "modern-traditional", price: 1320, dims: [178, 87, 93],
    blurb: "Rolled arms and a compact two-seat footprint.",
    description: "Wren keeps the details people love about a classic sofa, rolled arms and turned feet, and drops the skirts and piping. The charcoal weave gives a small sofa some weight.",
    materials: ["Textured weave in charcoal", "Timber frame", "Ebonised feet"], finish: "Charcoal",
    care: "Vacuum weekly. Spot-clean with cool water only.",
    alts: ["Charcoal two-seat sofa with rolled arms", "Wren loveseat from the opposite side", "Close view of the rolled arm and weave"],
  },
  {
    slug: "sol-nightstand", name: "Sol Nightstand", category: "Storage", style: "soft-minimal", price: 340, dims: [47, 47, 51],
    blurb: "A fluted ash drum that fits where corners can't.",
    description: "Sol is round, so it never catches a hip on the way past. Half-round fluting wraps the whole drum, which means it looks right beside a bed or standing alone by a chair.",
    materials: ["Solid ash fluting", "Ash veneer top"], finish: "Pale ash",
    care: "Use a coaster and dust the fluting with a soft brush.",
    alts: ["Round fluted ash nightstand", "Sol nightstand seen from higher up", "Close view of the fluted ash drum"],
  },
];

const bySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));
export const getProduct = (slug) => bySlug.get(slug);
export const formatPrice = (n) => `$${n.toLocaleString("en-US")}`;

// Same collection first (other categories before the same one), then same category.
export function getRelated(product, count = 4) {
  const score = (p) =>
    (p.style === product.style ? 4 : 0) + (p.category === product.category ? 1 : 2);
  return PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

export function filterProducts({ q = "", category = "", style = "", sort = "" }) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = PRODUCTS.filter((p) => {
    if (category && p.category !== category) return false;
    if (style && p.style !== style) return false;
    const text = [p.name, p.category, p.style, p.blurb, p.finish, ...p.materials].join(" ").toLowerCase();
    return terms.every((t) => text.includes(t));
  });
  const sorters = {
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return sorters[sort] ? list.sort(sorters[sort]) : list;
}
