export const COLLECTIONS = [
  {
    slug: "modern-traditional", name: "Modern Traditional", image: "rooms/living-traditional", second: "rooms/dining-traditional",
    tagline: "Familiar shapes, fewer flourishes.",
    intro: "Rolled arms, panelled walls and ladder-back chairs, redrawn with cleaner lines and a darker palette.",
    story: "This collection asks how much ornament you can remove before a classic stops being a classic. Turned legs become simple feet, cornices lose their carving, and near-black timber ties everything together.",
    notes: ["Anchor the room with one dark, tall piece.", "Use symmetry, then break it once.", "Let panelling or a deep wall colour do the decorating."],
    palette: [["Sage grey", "#8d8b7c"], ["Ebony", "#2f2a27"], ["Charcoal", "#4c4a48"], ["Rush", "#c8a66d"], ["Linen", "#ddd2bf"]],
  },
  {
    slug: "japandi", name: "Japandi", image: "rooms/living-japandi", second: "rooms/bedroom-japandi",
    tagline: "Low, light and nothing extra.",
    intro: "Japanese restraint meets Scandinavian comfort in pale oak, linen and soft lantern light.",
    story: "Japandi rooms are calm because the furniture stays close to the floor and leaves the walls alone. Slats and spindles add texture where another style might add colour.",
    notes: ["Keep sightlines below seated eye level.", "Repeat one timber throughout the room.", "Choose several low lamps over one bright one."],
    palette: [["Rice", "#e9e2d5"], ["Oak", "#c9a377"], ["Ash", "#dcc4a0"], ["Flax", "#c5b196"], ["Ink", "#383431"]],
  },
  {
    slug: "mid-century", name: "Mid-Century", image: "rooms/living-midcentury", second: "rooms/bedroom-midcentury",
    tagline: "Warm walnut and confident colour.",
    intro: "Tapered legs, honest joinery and a little ochre, inspired by the optimism of 1950s interiors.",
    story: "Everything here stands on slim, angled legs, so the floor stays visible and the room feels larger. Walnut brings the warmth while ochre, rust and saddle leather bring the energy.",
    notes: ["Choose one saturated colour and repeat it twice.", "Show the legs: avoid skirts and plinths.", "Hang art low, close to the furniture."],
    palette: [["Walnut", "#80502f"], ["Ochre", "#b57a1e"], ["Rust", "#9a5232"], ["Saddle", "#8a4b26"], ["Sand", "#d8c3a5"]],
  },
  {
    slug: "soft-minimal", name: "Soft Minimal", image: "rooms/living-soft", second: "rooms/reading-corner",
    tagline: "Simple rooms you can sink into.",
    intro: "Rounded bouclé, travertine and pale ash for spaces that are pared back but never cold.",
    story: "Minimalism can feel like a waiting room. This collection keeps the empty space but rounds every edge and swaps gloss for texture, so the quiet feels deliberate and comfortable.",
    notes: ["Mix at least three textures in one colour.", "Choose curves for anything you touch.", "Leave one wall completely empty."],
    palette: [["Ivory", "#ece4d6"], ["Travertine", "#d9c9b0"], ["Pale ash", "#dcc4a0"], ["Clay", "#9c6a4a"], ["Graphite", "#1b1a19"]],
  },
];

export const getCollection = (slug) => COLLECTIONS.find((c) => c.slug === slug);
