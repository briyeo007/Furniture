import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Img from "../components/Img/Img";
import Palette from "../components/Palette/Palette";
import PageIntro from "../components/PageIntro/PageIntro";
import ProductCard from "../components/ProductCard/ProductCard";
import { COLLECTIONS, getCollection } from "../data/collections";
import { formatPrice, getProduct } from "../data/products";
import Reveal from "../components/Reveal/Reveal";
import "./Services.scss";

const PACKAGES = [
  { name: "One Corner", length: "One week", text: "A reading nook, an entry or a desk that never quite worked. You get a layout sketch, a palette and three pieces." },
  { name: "One Room", length: "Three weeks", text: "A full plan for a living room, bedroom or dining room, with lighting, layout options and a complete furniture list." },
  { name: "Whole Home", length: "Ten weeks", text: "One material story carried from room to room, phased so that you can live in the house while it happens." },
];

const STEPS = [
  ["Listen", "We start with how you use the room at 8 am and at 8 pm, not with a style quiz."],
  ["Measure", "Doors, sockets, sunlight and the sofa you refuse to part with all go on the plan."],
  ["Sample", "Fabric, timber and stone sit in the real room for a few days before anything is chosen."],
  ["Place", "Large pieces first, lamps second, objects last. Then we leave one spot empty on purpose."],
];

const ROOM_CHOICES = {
  "Living room": { "modern-traditional": ["wren-loveseat", "colby-bookcase", "dune-table-lamp"], japandi: ["sora-daybed", "nori-low-table", "tomo-lantern"], "mid-century": ["marlowe-sofa", "ines-lounge-chair", "vela-arc-lamp"], "soft-minimal": ["halden-sofa", "orsa-coffee-table", "kumo-armchair"] },
  Bedroom: { "modern-traditional": ["elden-upholstered-bed", "sol-nightstand", "dune-table-lamp"], japandi: ["mori-platform-bed", "kiri-slatted-cabinet", "tomo-lantern"], "mid-century": ["palmer-bed", "ines-lounge-chair", "fenn-sideboard"], "soft-minimal": ["mori-platform-bed", "sol-nightstand", "kumo-armchair"] },
  "Dining room": { "modern-traditional": ["harrow-dining-table", "ashby-dining-chair", "colby-bookcase"], japandi: ["linden-dining-table", "tala-dining-chair", "kiri-slatted-cabinet"], "mid-century": ["linden-dining-table", "fenn-sideboard", "vela-arc-lamp"], "soft-minimal": ["pim-pendant", "tala-dining-chair", "arlo-open-shelf"] },
};

const MOODS = {
  "Bright and open": "Keep the window wall clear and hang nothing above eye level on it.",
  "Warm and dim": "Use three lamps below shoulder height and leave the ceiling light off.",
  "Calm and tidy": "Give every small object a closed door to live behind, then leave one surface empty.",
};

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="brief__group">
      <legend className="h3">{legend}</legend>
      <div>
        {options.map(([id, label]) => (
          <label key={id}>
            <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Services() {
  const [room, setRoom] = useState("Living room");
  const [style, setStyle] = useState("japandi");
  const [mood, setMood] = useState("Warm and dim");
  const { hash } = useLocation();
  const collection = getCollection(style);
  const pieces = ROOM_CHOICES[room][style].map(getProduct);
  const total = pieces.reduce((sum, p) => sum + p.price, 0);

  // This page loads on demand, so a link to #brief has to scroll once it exists.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <PageIntro title="A design studio, imagined">
        This service is fictional, created to show how an interior studio could present its work. You can’t book it, but the room brief below really works.
      </PageIntro>
      <Img className="svc__hero" name="rooms/materials" alt="Samples of fabric, wood, stone and brass on a pale table" eager />

      <section className="section wrap">
        <Reveal as="h2" className="h2">Three sizes of help</Reveal>
        <div className="svc__packages">
          {PACKAGES.map((p) => (
            <article key={p.name}>
              <h3 className="h-box">{p.name}</h3>
              <p className="svc__length">{p.length}</p>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="brief" className="brief section" aria-labelledby="brief-title">
        <div className="brief__inner wrap on-dark">
          <div className="brief__form">
            <h2 className="h2" id="brief-title">Build a room brief</h2>
            <Choice legend="Which room?" name="room" options={Object.keys(ROOM_CHOICES).map((r) => [r, r])} value={room} onChange={setRoom} />
            <Choice legend="Which style?" name="style" options={COLLECTIONS.map((c) => [c.slug, c.name])} value={style} onChange={setStyle} />
            <Choice legend="How should it feel?" name="mood" options={Object.keys(MOODS).map((m) => [m, m])} value={mood} onChange={setMood} />
          </div>
          <div className="brief__result">
            <p className="brief__summary h-box" role="status">A {mood.toLowerCase()} {room.toLowerCase()} in the {collection.name} style.</p>
            <Palette colors={collection.palette} />
            <p className="brief__tip"><strong>Try this first:</strong> {MOODS[mood]}</p>
            <div className="brief__pieces">
              {pieces.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
            <p className="brief__total">Example total {formatPrice(total)}. <Link className="link" to={`/collections/${style}`}>See the full collection</Link></p>
          </div>
        </div>
      </section>

      <section className="section section--last wrap">
        <Reveal as="h2" className="h2">How it would work</Reveal>
        <ol className="svc__steps">
          {STEPS.map(([title, text]) => <li key={title}><h3 className="h3">{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>
    </>
  );
}
