import Icon from "../Icon/Icon";
import { toggleWishlist, useWishlist } from "../../lib/wishlist";
import "./WishlistButton.scss";

export default function WishlistButton({ product, withLabel = false }) {
  const saved = useWishlist().includes(product.slug);
  return (
    <button
      type="button"
      className={`wish ${withLabel ? "wish--label btn btn--ghost" : ""} ${saved ? "wish--on" : ""}`}
      aria-pressed={saved}
      aria-label={`Save ${product.name} to wishlist`}
      onClick={() => toggleWishlist(product.slug)}
    >
      <Icon name="heart" size={20} />
      {withLabel && <span>{saved ? "Saved to wishlist" : "Save to wishlist"}</span>}
    </button>
  );
}
