import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import Img from "../Img/Img";
import { formatPrice, getProduct } from "../../data/products";
import "./RoomScene.scss";

// A room picture with a marker on each piece of furniture.
export default function RoomScene({ room, current, sizes, eager = false }) {
  return (
    <div className="scene">
      <Img name={room.image} alt={room.alt} sizes={sizes} eager={eager} />
      {Object.entries(room.spots ?? {}).map(([slug, [x, y]]) => {
        const product = getProduct(slug);
        const side = x > 60 ? "left" : "right";
        return (
          <Link key={slug} to={`/furniture/${slug}`} className={`spot spot--${side} ${slug === current ? "spot--current" : ""}`} style={{ left: `${x}%`, top: `${y}%` }} aria-current={slug === current ? "page" : undefined}>
            <span className="spot__dot"><Icon name="plus" size={14} /></span>
            <span className="spot__label">{product.name} <span>{formatPrice(product.price)}</span></span>
          </Link>
        );
      })}
    </div>
  );
}
