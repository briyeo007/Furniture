import { Link } from "react-router-dom";
import Dots from "../Dots/Dots";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import useSlider from "../../hooks/useSlider";
import "./Hero.scss";

const HIGHLIGHTS = [
  { title: "Dining Tables", desc: "More Guests, More Table", to: "/furniture?category=Tables" },
  { title: "WINTER WARMTH", desc: "Walnut, Ochre and Rust", to: "/collections/mid-century" },
  { title: "New Arrivals", desc: "See Our Latest Designs", to: "/furniture" },
];

export default function Hero() {
  const { ref, active, goTo, trackProps } = useSlider(HIGHLIGHTS.length);
  const [animRef, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const on = isVisible ? "visible" : "";
  const onWheel = (e) => goTo(Math.max(0, Math.min(HIGHLIGHTS.length - 1, active + Math.sign(e.deltaY))));

  return (
    <section className="hero on-dark" ref={animRef}>
      <div className="hero__inner">
        <div className="hero__content">
          <Img className="hero__image" name="rooms/hero" alt="Dusky living room with ochre sofas, a brass arc lamp and a travertine table" eager />
          <h1 className={`hero__title anim-text ${on}`}>Christmas Rooms</h1>
          <p className={`hero__sub anim-text delay-1 ${on}`}>~WEEKEND IDEAS~</p>
          <Link to="/inspiration" className={`hero__btn anim-text delay-2 ${on}`}>Start Exploring</Link>
        </div>

        <div className="hero__slider" onWheel={onWheel}>
          <ul className="hero__track slider" ref={ref} {...trackProps}>
            {HIGHLIGHTS.map((item) => (
              <li className="hero__card" key={item.title}>
                <h2 className="hero__card-title">{item.title}</h2>
                <strong className="hero__card-desc">{item.desc}</strong>
                <Link className="hero__card-icon" to={item.to} aria-label={`${item.title}: ${item.desc}`} />
              </li>
            ))}
          </ul>
          <Dots block="hero" labels={HIGHLIGHTS.map((h) => h.title)} active={active} onSelect={goTo} selectOnHover />
        </div>
      </div>
    </section>
  );
}
