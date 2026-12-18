import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro/PageIntro";
import ProductCard from "../components/ProductCard/ProductCard";
import { formatPrice, getProduct } from "../data/products";
import { clearWishlist, useWishlist } from "../lib/wishlist";
import "./Wishlist.scss";

export default function Wishlist() {
  const items = useWishlist().map(getProduct);
  const total = items.reduce((sum, p) => sum + p.price, 0);

  return (
    <>
      <PageIntro title="Wishlist">Saved in this browser only. Nothing is sent anywhere, and nothing here can be bought.</PageIntro>
      <section className="wl wrap section--last" aria-label="Saved furniture">
        {items.length > 0 ? (
          <>
            <div className="wl__bar">
              <p role="status">{items.length} {items.length === 1 ? "piece" : "pieces"}, example total {formatPrice(total)}</p>
              <button type="button" className="link" onClick={clearWishlist}>Remove all</button>
            </div>
            <div className="pgrid">{items.map((p) => <ProductCard key={p.slug} product={p} as="h2" />)}</div>
          </>
        ) : (
          <div className="wl__empty on-dark">
            <h2 className="h2">No saved pieces yet</h2>
            <p>Press the heart on any piece of furniture and it will wait for you here.</p>
            <Link className="btn" to="/furniture">Browse Furniture</Link>
          </div>
        )}
      </section>
    </>
  );
}
