import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./BrowseByRoom.scss";

const CARDS = [
  { id: "living", name: "Living", sub: "Gather", room: "Living Room", image: "rooms/living-midcentury" },
  { id: "bedroom", name: "Bedroom", sub: "Rest", room: "Bedroom", image: "rooms/bedroom-japandi" },
  { id: "small", name: "Corners", sub: "Pause", room: "Small Spaces", image: "rooms/reading-corner" },
  { id: "dining", name: "Dining", sub: "Share", room: "Dining Room", image: "rooms/dining-traditional" },
];

export default function BrowseByRoom() {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });
  return (
    <section className="bbr section section--last wrap" ref={ref}>
      <h2 className={`h2 anim-text ${isVisible ? "visible" : ""}`}>Browse by Room</h2>
      <div className="bbr__list">
        {CARDS.map((card, i) => (
          <Link key={card.id} to={`/inspiration?room=${encodeURIComponent(card.room)}`} className={`bbr__card bbr__card--${card.id} anim-scale delay-${i + 1} ${isVisible ? "visible" : ""}`}>
            <Img name={card.image} alt="" sizes="(min-width: 1024px) 50vw, 92vw" />
            <div className="bbr__overlay">
              <strong className="bbr__name">{card.name}</strong>
              <span className="bbr__sub">{card.sub}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
