import { Link } from "react-router-dom";
import Icon from "../components/Icon/Icon";
import Img from "../components/Img/Img";
import PageIntro from "../components/PageIntro/PageIntro";
import Palette from "../components/Palette/Palette";
import { COLLECTIONS } from "../data/collections";
import useScrollAnimation from "../hooks/useScrollAnimation";
import "./Collections.scss";

function Panel({ collection, eager }) {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.15 });
  return (
    <section className="panel" ref={ref}>
      <div className="panel__image">
        <Img name={collection.image} alt={`${collection.name} living room scene`} sizes="(min-width: 1024px) 64vw, 100vw" eager={eager} />
      </div>
      <div className={`panel__body anim-text ${isVisible ? "visible" : ""}`}>
        <h2 className="panel__name">{collection.name}</h2>
        <p className="panel__tagline">{collection.tagline}</p>
        <p>{collection.intro}</p>
        <Palette colors={collection.palette} />
        <Link className="link" to={`/collections/${collection.slug}`} aria-label={`View the ${collection.name} collection`}>View collection <Icon name="arrow" size={18} /></Link>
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
        {COLLECTIONS.map((c, i) => <Panel key={c.slug} collection={c} eager={i === 0} />)}
      </div>
    </>
  );
}
