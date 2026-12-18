import { Link } from "react-router-dom";
import Dots from "../Dots/Dots";
import Icon from "../Icon/Icon";
import Img from "../Img/Img";
import useSlider from "../../hooks/useSlider";
import "./Hero.scss";

const HIGHLIGHTS = [
  { title: "Dining Tables", desc: "More guests, more table", to: "/furniture?category=Tables" },
  { title: "Warm Walnut", desc: "The Mid-Century collection", to: "/collections/mid-century" },
  { title: "Quiet Corners", desc: "Ideas for small spaces", to: "/inspiration?room=Small+Spaces" },
];

export default function Hero() {
  const { ref, active, goTo, trackProps } = useSlider(HIGHLIGHTS.length);

  return (
    <section className="hero on-dark">
      <Img className="hero__image" name="rooms/hero" alt="Dusky living room with ochre sofas, a brass arc lamp and a travertine table" eager />
      <div className="hero__content">
        <h1 className="hero__title">Quiet Rooms</h1>
        <p className="hero__sub">An interior redesign concept</p>
        <Link to="/furniture" className="btn btn--light hero__btn">Explore Furniture</Link>
      </div>

      <div className="hero__strip">
        <ul className="hero__track slider" ref={ref} {...trackProps}>
          {HIGHLIGHTS.map((item) => (
            <li className="hero__card" key={item.title}>
              <Link to={item.to}>
                <strong className="hero__card-title">{item.title}</strong>
                <span className="hero__card-desc">{item.desc}</span>
                <span className="hero__card-icon"><Icon name="arrow" size={18} /></span>
              </Link>
            </li>
          ))}
        </ul>
        <Dots className="hero__dots" labels={HIGHLIGHTS.map((h) => h.title)} active={active} onSelect={goTo} />
      </div>
    </section>
  );
}
