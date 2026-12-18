import { Link } from "react-router-dom";
import Dots from "../Dots/Dots";
import Icon from "../Icon/Icon";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import useSlider from "../../hooks/useSlider";
import "./OurHome.scss";

const CARDS = [
  { title: "Furniture", to: "/furniture", image: "rooms/entry", text: "Twenty-four original concept pieces across six categories. Search, filter, zoom in and keep a wishlist of the ones you like." },
  { title: "Services", to: "/services", image: "rooms/materials", text: "A fictional design studio with a working idea behind it: answer three questions and get a palette and a starting set of furniture." },
  { title: "Collections", to: "/collections", image: "rooms/bedroom-traditional", text: "Four styles, each with its own colours, rooms and rules of thumb, from panelled and dark to pale and low." },
];

export default function OurHome() {
  const [animRef, isVisible] = useScrollAnimation();
  const { ref, active, goTo, trackProps } = useSlider(CARDS.length);
  return (
    <section className="ourhome section wrap" ref={animRef}>
      <h2 className={`h2 anim-text ${isVisible ? "visible" : ""}`}>Make yourself at home</h2>
      <ul className="ourhome__slider slider" ref={ref} {...trackProps}>
        {CARDS.map((card) => (
          <li className="ourhome__card" key={card.title}>
            <Link to={card.to}>
              <div className="ourhome__img"><Img name={card.image} alt="" sizes="(min-width: 1024px) 32vw, (min-width: 768px) 70vw, 90vw" /></div>
              <div className="ourhome__body">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="ourhome__arrow"><Icon name="arrow" /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Dots className="ourhome__dots" labels={CARDS.map((c) => c.title)} active={active} onSelect={goTo} />
    </section>
  );
}
