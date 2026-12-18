import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./About.scss";

const ITEMS = [
  {
    side: "right", image: "rooms/studio", alt: "Design desk with fabric swatches, drawings and a lamp",
    title: "About the Project", to: "/about", action: "Read the Story",
    text: "Living Spaces began as a class assignment in web publishing. This redesign turns that single page into a complete site with its own furniture, rooms and point of view.",
  },
  {
    side: "left", image: "rooms/reading-corner", alt: "Ivory tub chair beside an open shelf and paper lantern",
    title: "Rooms to Borrow From", to: "/inspiration", action: "See the Gallery",
    text: "Sixteen living rooms, bedrooms, dining rooms and small corners. Open a scene, tap a marker and go straight to the piece you were looking at.",
  },
];

function Item({ side, image, alt, title, to, action, text }) {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const on = isVisible ? "visible" : "";
  return (
    <div className={`about__item about__item--${side}`} ref={ref}>
      <div className={`about__image anim-scale ${on}`}>
        <Img name={image} alt={alt} sizes="(min-width: 1024px) 66vw, 100vw" />
      </div>
      <div className={`about__box on-dark anim-slide-${side} ${on}`}>
        <h2 className="about__title">{title}</h2>
        <p className="about__desc">{text}</p>
        <Link to={to} className="btn btn--light">{action}</Link>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section className="about section wrap" aria-label="Introduction">
      {ITEMS.map((item) => <Item key={item.title} {...item} />)}
    </section>
  );
}
