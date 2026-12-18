import { Link } from "react-router-dom";
import Img from "../Img/Img";
import WishlistButton from "../WishlistButton/WishlistButton";
import { formatPrice } from "../../data/products";
import "./ProductCard.scss";

const SIZES = "(min-width: 1600px) 365px, (min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 46vw";

export default function ProductCard({ product, eager = false, as: Heading = "h3" }) {
  return (
    <article className="pcard">
      <div className="pcard__media">
        <Img name={`products/${product.slug}-1`} alt="" sizes={SIZES} eager={eager} />
        <Img className="pcard__alt" name={`products/${product.slug}-3`} alt="" sizes={SIZES} />
      </div>
      <div className="pcard__body">
        <Heading className="pcard__name">
          <Link to={`/furniture/${product.slug}`}>{product.name}</Link>
        </Heading>
        <p className="pcard__finish">{product.finish}</p>
        <p className="pcard__price">
          <span className="blind">Example price </span>
          {formatPrice(product.price)}
        </p>
      </div>
      <div className="pcard__wish">
        <WishlistButton product={product} />
      </div>
    </article>
  );
}
