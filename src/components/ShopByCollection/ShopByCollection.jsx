import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./ShopByCollection.scss";

const CARDS = [
  { id: "bedroom", name: "Bedroom", sub: "living spaces", room: "Bedroom", image: "rooms/bedroom-japandi" },
  { id: "corners", name: "Corners", sub: "Small Spaces", room: "Small Spaces", image: "rooms/reading-corner" },
  { id: "dining", name: "DINING", sub: "Long Tables", room: "Dining Room", image: "rooms/dining-traditional" },
  { id: "living", name: "Living", sub: "for living spaces", room: "Living Room", image: "photos/photo-tufted-sofa" },
];

export default function ShopByCollection() {
  const [animRef, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const on = isVisible ? "visible" : "";
  return (
    <section className="sbc" ref={animRef}>
      <div className="sbc__inner">
        <h2 className={`sbc__title anim-text ${on}`}>Shop By Room</h2>
        <div className="sbc__list">
          {CARDS.map((card, i) => (
            <Link key={card.id} to={`/inspiration?room=${encodeURIComponent(card.room)}`} className={`sbc__card sbc__card--${card.id} anim-scale delay-${i + 1} ${on}`}>
              <Img name={card.image} alt="" sizes="(min-width: 1600px) 1140px, 100vw" />
              <div className="sbc__overlay">
                <strong className="sbc__name">{card.name}</strong>
                <p className="sbc__sub">{card.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
