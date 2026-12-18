import { Link } from "react-router-dom";
import Img from "../components/Img/Img";
import PageIntro from "../components/PageIntro/PageIntro";
import Palette from "../components/Palette/Palette";
import { CREATOR, SITE } from "../data/site";
import "./About.scss";

const COLORS = [["White", "#ffffff"], ["Cream", "#f6f2eb"], ["Sand", "#e3dbcf"], ["Ochre", "#96610f"], ["Charcoal", "#1f1c1a"]];

const CHANGES = [
  ["One page", "A connected site with a catalogue, collections, gallery and services concept"],
  ["Links that went nowhere", "Every link and button leads to something that works"],
  ["Content that vanished on scroll", "Motion that plays once, and not at all if you prefer less of it"],
  ["Borrowed brand photography", "Original 3D scenes, plus a few public-domain photographs"],
  ["Sales banners", "Plain labels that say this is a concept"],
];

export default function About() {
  return (
    <>
      <PageIntro title="One class project, given more room">
        Living Spaces started as a single landing page built for a web publishing course. This version keeps its warm, cinematic mood and rebuilds everything around it.
      </PageIntro>
      <Img className="ab__hero" name="rooms/studio" alt="A dark trestle desk with swatches, a ceramic lamp and framed prints" eager />

      <section className="ab__idea section wrap">
        <h2 className="h2">The idea</h2>
        <div>
          <p className="ab__lead">Most furniture sites sell objects. I wanted to see what happens when the room comes first.</p>
          <p>So every scene is a way in. You can arrive through a picture, a style, a search or three quick questions, and each route ends at the same set of twenty-four pieces. The furniture was designed for this site, which means the rooms, colours and product pages all belong to one world.</p>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="h2">What changed</h2>
        <table className="ab__table">
          <thead><tr><th scope="col">Class project</th><th scope="col">This redesign</th></tr></thead>
          <tbody>{CHANGES.map(([before, after]) => <tr key={before}><td>{before}</td><td>{after}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="section wrap ab__system">
        <h2 className="h2">The design system</h2>
        <Palette colors={COLORS} large />
        <div className="ab__type">
          <p className="ab__playfair">Playfair Display <span>for headings and furniture names</span></p>
          <p className="ab__inter">Inter <span>for everything you need to read or press</span></p>
          <p className="ab__script">Italianno <span>once, on the opening screen, as a nod to the original</span></p>
        </div>
      </section>

      <section className="ab__made section">
        <Img name="rooms/living-midcentury" alt="Rendered mid-century living room with leather chairs" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div>
          <h2 className="h2">How the rooms were made</h2>
          <p>Each piece was modelled in code with Three.js, then lit and path-traced in the browser. Because the scenes are real 3D, the same files supply the product dimensions and the exact position of every marker in the gallery.</p>
          <p>The site itself is React, React Router, Sass and Vite. There is no checkout, account or tracking. Your wishlist stays in your own browser.</p>
          <Link className="btn" to="/inspiration">Visit the Rooms</Link>
        </div>
      </section>

      <section className="section section--last wrap ab__note">
        <h2 className="h2">Please note</h2>
        <p>{SITE.disclaimer} Product names, prices and services are invented for demonstration. The project was designed and developed by <Link className="link" to="/contact">{CREATOR.name}</Link>.</p>
      </section>
    </>
  );
}
