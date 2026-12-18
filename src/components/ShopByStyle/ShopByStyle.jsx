import { Link } from "react-router-dom";
import Dots from "../Dots/Dots";
import Img from "../Img/Img";
import { COLLECTIONS } from "../../data/collections";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import useSlider from "../../hooks/useSlider";
import "./ShopByStyle.scss";

const PIECES = {
  "modern-traditional": "products/wren-loveseat-1",
  japandi: "products/kiri-slatted-cabinet-1",
  "mid-century": "products/ines-lounge-chair-1",
  "soft-minimal": "products/kumo-armchair-1",
};

export default function ShopByStyle() {
  const [animRef, isVisible] = useScrollAnimation();
  const { ref, active, goTo, trackProps } = useSlider(COLLECTIONS.length);

  return (
    <section className="sbs section wrap" ref={animRef}>
      <h2 className={`h2 anim-text ${isVisible ? "visible" : ""}`}>Explore by Style</h2>
      <ul className="sbs__track slider" ref={ref} {...trackProps}>
        {COLLECTIONS.map((c, i) => (
          <li className={`sbs__slide anim-text delay-${i + 1} ${isVisible ? "visible" : ""}`} key={c.slug}>
            <Link to={`/collections/${c.slug}`} className="sbs__card">
              <h3 className="sbs__label">{c.name}</h3>
              <div className="sbs__image"><Img name={PIECES[c.slug]} alt="" sizes="(min-width: 1280px) 330px, (min-width: 768px) 45vw, 85vw" /></div>
              <div className="sbs__content">
                <p>{c.intro}</p>
                <span className="link">View collection</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Dots className="sbs__dots" labels={COLLECTIONS.map((c) => c.name)} active={active} onSelect={goTo} />
    </section>
  );
}
