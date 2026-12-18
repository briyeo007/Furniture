import { Link } from "react-router-dom";
import Img from "../components/Img/Img";
import PageIntro from "../components/PageIntro/PageIntro";
import Palette from "../components/Palette/Palette";
import { CREATOR, SITE } from "../data/site";
import Reveal from "../components/Reveal/Reveal";
import "./About.scss";

const COLORS = [["White", "#ffffff"], ["Grey", "#6c6c6c"], ["Brown", "#4a3a3a"], ["Night", "#1a1a1a"]];

const CHANGES = [
  ["One page", "A connected site with a catalogue, collections, gallery and services concept"],
  ["Links that went nowhere", "Every link and button leads to something that works"],
  ["One home page design", "The same fonts, boxes, buttons and scroll motion on every page"],
  ["Borrowed brand photography", "Original 3D scenes, plus a few public-domain photographs"],
  ["Sales banners", "Plain labels that say this is a concept"],
];

export default function About() {
  return (
    <>
      <PageIntro title="One class project, given more room">
        Living Spaces started as a single landing page built for a web publishing course. That page is still the front door, and every other room on the site takes its type, colour and movement from it.
      </PageIntro>
      <Img className="ab__hero" name="rooms/studio" alt="A dark trestle desk with swatches, a ceramic lamp and framed prints" eager />

      <section className="ab__idea section wrap">
        <Reveal as="h2" className="h2">The idea</Reveal>
        <div>
          <p className="ab__lead">Most furniture sites sell objects. I wanted to see what happens when the room comes first.</p>
          <p>So every scene is a way in. You can arrive through a picture, a style, a search or three quick questions, and each route ends at the same set of twenty-four pieces. The furniture was designed for this site, which means the rooms, colours and product pages all belong to one world.</p>
        </div>
      </section>

      <section className="section wrap">
        <Reveal as="h2" className="h2">What changed</Reveal>
        <table className="ab__table">
          <thead><tr><th scope="col">Class project</th><th scope="col">This redesign</th></tr></thead>
          <tbody>{CHANGES.map(([before, after]) => <tr key={before}><td>{before}</td><td>{after}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="section wrap ab__system">
        <Reveal as="h2" className="h2">The design system</Reveal>
        <Palette colors={COLORS} large />
        <div className="ab__type">
          <p className="ab__playfair">Playfair Display <span>for headings and room names</span></p>
          <p className="ab__inter">Inter <span>for everything you need to read or press</span></p>
          <p className="ab__istok">Istok Web <span>for short captions and subtitles</span></p>
          <p className="ab__script">Italianno <span>for the opening screen, and for getting lost</span></p>
        </div>
      </section>

      <section className="ab__made section">
        <Img name="rooms/living-midcentury" alt="Rendered mid-century living room with leather chairs" />
        <Reveal type="slide-right" className="on-dark">
          <h2 className="h-box">How the rooms were made</h2>
          <p>Each piece was modelled in code with Three.js, then lit and path-traced in the browser. Because the scenes are real 3D, the same files supply the product dimensions and the exact position of every marker in the gallery.</p>
          <p>The site itself is React, React Router, Sass and Vite. There is no checkout, account or tracking. Your wishlist stays in your own browser.</p>
          <Link className="btn" to="/inspiration">Visit the Rooms</Link>
        </Reveal>
      </section>

      <section className="section section--last wrap ab__note">
        <Reveal as="h2" className="h2">Please note</Reveal>
        <p>{SITE.disclaimer} Product names, prices and services are invented for demonstration. The project was designed and developed by <Link className="link" to="/contact">{CREATOR.name}</Link>.</p>
      </section>
    </>
  );
}
