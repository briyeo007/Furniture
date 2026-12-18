import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Dots from "../Dots/Dots";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import useSlider from "../../hooks/useSlider";
import "./OurHome.scss";

const CARDS = [
  { title: "Furniture", to: "/furniture", image: "rooms/entry", alt: "Walnut sideboard with a lamp and framed print", text: "Twenty-four original concept pieces across six categories. Search, filter, zoom in and keep a wishlist of the ones you like." },
  { title: "Services", to: "/services", image: "rooms/materials", alt: "Fabric, timber and stone samples on a pale table", text: "A fictional design studio with a working idea behind it: answer three questions and get a palette and a starting set of furniture." },
  { title: "Collections", to: "/collections", image: "rooms/bedroom-traditional", alt: "Panelled bedroom with a channelled upholstered bed", text: "Four styles, each with its own colours, rooms and rules of thumb, from panelled and dark to pale and low." },
];

export default function OurHome() {
  const [animRef, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const { ref, active, goTo, trackProps } = useSlider(CARDS.length);
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const update = () => setPerView(wide.matches ? 2 : 1);
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, []);

  const pages = CARDS.filter((_, i) => i % perView === 0);
  return (
    <section className="ourhome" ref={animRef}>
      <div className="ourhome__inner">
        <h2 className={`ourhome__title anim-text ${isVisible ? "visible" : ""}`}>Our home <br className="mobile-br" />with Living spaces</h2>

        <ul className="ourhome__slider slider" ref={ref} {...trackProps}>
          {CARDS.map((card) => (
            <li className="ourhome__card" key={card.title}>
              <Img className="ourhome__img" name={card.image} alt={card.alt} sizes="(min-width: 1600px) 750px, (min-width: 1024px) 50vw, 100vw" />
              <div className="ourhome__body">
                <h3 className="ourhome__card-title">{card.title}</h3>
                <p className="ourhome__card-desc">{card.text}</p>
                <Link to={card.to} className="ourhome__arrow" aria-label={`Go to ${card.title}`} />
              </div>
            </li>
          ))}
        </ul>

        <Dots block="ourhome" labels={pages.map((c) => c.title)} active={Math.floor(active / perView)} onSelect={(i) => goTo(i * perView)} />
      </div>
    </section>
  );
}
