import { Link } from "react-router-dom";
import Dots from "../Dots/Dots";
import Img from "../Img/Img";
import { COLLECTIONS } from "../../data/collections";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import useSlider from "../../hooks/useSlider";
import "./ShopByStyle.scss";

// id keeps the staggered offsets of the original four slides.
const SLIDES = {
  "modern-traditional": { id: "modern-traditional", image: "rooms/dining-traditional", alt: "Black ladder-back chairs around a dark trestle table" },
  japandi: { id: "japandi", image: "rooms/living-japandi", alt: "Pale oak daybed and low slatted table under a framed print" },
  "mid-century": { id: "midcentury", image: "rooms/living-midcentury", alt: "Walnut sideboard with a vase of branches and a lamp" },
  "soft-minimal": { id: "community", image: "rooms/living-soft", alt: "Ivory bouclé sofa beside a travertine table" },
};

export default function ShopByStyle() {
  const [animRef, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const { ref, active, goTo, trackProps } = useSlider(COLLECTIONS.length, { nested: true });

  return (
    <section className="sbs" ref={animRef}>
      <div className="sbs__inner">
        <h2 className={`sbs__title anim-text ${isVisible ? "visible" : ""}`}>Shop By Style</h2>

        <div className="sbs__slider slider" ref={ref} {...trackProps}>
          <ul className="sbs__track">
            {COLLECTIONS.map(({ slug, name, intro }) => (
              <li className={`sbs__slide sbs__slide--${SLIDES[slug].id}`} key={slug}>
                <h3 className="sbs__label">{name}</h3>
                <div className="sbs__main">
                  <Img className="sbs__image" name={SLIDES[slug].image} alt={SLIDES[slug].alt} sizes="(min-width: 768px) 700px, 460px" />
                  <div className="sbs__content">
                    <p className="sbs__desc">{intro}</p>
                    <Link to={`/collections/${slug}`} className="sbs__link" aria-label={`View now: the ${name} collection`}>View Now</Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Dots block="sbs" labels={COLLECTIONS.map((c) => c.name)} active={active} onSelect={goTo} />
      </div>
    </section>
  );
}
