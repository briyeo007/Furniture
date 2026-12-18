import { Link } from "react-router-dom";
import Img from "../components/Img/Img";
import PageIntro from "../components/PageIntro/PageIntro";
import Palette from "../components/Palette/Palette";
import { COLLECTIONS } from "../data/collections";
import useScrollAnimation from "../hooks/useScrollAnimation";
import "./Collections.scss";

function Panel({ collection, index }) {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const on = isVisible ? "visible" : "";
  return (
    <section className="panel" ref={ref}>
      <Img className={`panel__image anim-scale ${on}`} name={collection.image} alt={`${collection.name} living room scene`} sizes="(min-width: 1024px) 64vw, 100vw" eager={index === 0} />
      <div className={`panel__body on-dark anim-slide-${index % 2 ? "left" : "right"} ${on}`}>
        <h2 className="h-box">{collection.name}</h2>
        <p className="panel__tagline">{collection.tagline}</p>
        <p>{collection.intro}</p>
        <Palette colors={collection.palette} />
        <Link className="btn" to={`/collections/${collection.slug}`} aria-label={`View more of the ${collection.name} collection`}>View More</Link>
      </div>
    </section>
  );
}

export default function Collections() {
  return (
    <>
      <PageIntro title="Four ways to live">
        Each collection is a small set of rules: a palette, a handful of materials and six pieces that follow them. Pick the one that feels like home, or mix two.
      </PageIntro>
      <div className="section--last">
        {COLLECTIONS.map((c, i) => <Panel key={c.slug} collection={c} index={i} />)}
      </div>
    </>
  );
}
