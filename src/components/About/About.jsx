import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./About.scss";

const ITEMS = [
  {
    id: "about", side: "right", image: "rooms/studio", alt: "Design desk with fabric swatches, drawings and a lamp",
    title: "About Us", to: "/about", label: "View more about the project",
    text: "Living Spaces began as a single page for a web publishing class. It has since grown into a complete concept site with its own furniture, rooms and point of view, all designed and built by one person who wanted to see how far a classroom idea could go.",
  },
  {
    id: "community", side: "left", image: "rooms/living-japandi", alt: "Pale oak daybed, paper lantern and ivory tub chair in a quiet living room",
    title: "Inspiration", to: "/inspiration", label: "View more room inspiration",
    text: "Sixteen living rooms, bedrooms, dining rooms and small corners to borrow from. Open a scene, tap a marker and go straight to the piece you were looking at, with its size, materials and matching furniture.",
  },
];

function Item({ id, side, image, alt, title, to, label, text }) {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const on = isVisible ? "visible" : "";
  return (
    <div className="about__item" ref={ref}>
      <Img className={`about__image about__image--${id} anim-scale ${on}`} name={image} alt={alt} sizes="(min-width: 1024px) 73vw, 110vw" />
      <div className={`about__box about__box--${side} on-dark anim-slide-${side} ${on}`}>
        <h2 className={`about__title anim-text ${on}`}>{title}</h2>
        <p className={`about__desc anim-text delay-1 ${on}`}>{text}</p>
        <Link to={to} className={`about__btn anim-text delay-2 ${on}`} aria-label={label}>View More</Link>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section className="about" aria-label="Introduction">
      <div className="about__inner">
        <div className="about__wrapper">
          {ITEMS.map((item) => <Item key={item.id} {...item} />)}
        </div>
      </div>
    </section>
  );
}
