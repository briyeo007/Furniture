import { Link, useParams } from "react-router-dom";
import Gallery from "../components/Gallery/Gallery";
import Icon from "../components/Icon/Icon";
import ProductCard from "../components/ProductCard/ProductCard";
import RoomScene from "../components/RoomScene/RoomScene";
import WishlistButton from "../components/WishlistButton/WishlistButton";
import { getCollection } from "../data/collections";
import { formatPrice, getProduct, getRelated } from "../data/products";
import { ROOMS } from "../data/rooms";
import NotFound from "./NotFound";
import Reveal from "../components/Reveal/Reveal";
import "./ProductDetail.scss";

const inches = (cm) => Math.round(cm / 2.54);

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug);
  if (!product) return <NotFound />;

  const collection = getCollection(product.style);
  const room = ROOMS.find((r) => r.spots?.[slug]);
  const [w, d, h] = product.dims;

  return (
    <>
      <div className="pd wrap">
        <nav className="pd__crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/furniture">Furniture</Link></li>
            <li><Link to={`/furniture?category=${product.category}`}>{product.category}</Link></li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <Gallery key={slug} product={product} />

        <div className="pd__info">
          <h1 className="pd__name h2">{product.name}</h1>
          <p className="pd__blurb">{product.blurb}</p>
          <p className="pd__price">{formatPrice(product.price)} <span>Example price. This concept piece is not for sale.</span></p>
          <WishlistButton product={product} withLabel />
          <p className="pd__text">{product.description}</p>

          <dl className="pd__specs">
            <div>
              <dt>Size</dt>
              <dd>W {w} × D {d} × H {h} cm<br /><span>W {inches(w)} × D {inches(d)} × H {inches(h)} in</span></dd>
            </div>
            <div>
              <dt>Materials</dt>
              <dd><ul>{product.materials.map((m) => <li key={m}>{m}</li>)}</ul></dd>
            </div>
            <div><dt>Finish</dt><dd>{product.finish}</dd></div>
            <div><dt>Care</dt><dd>{product.care}</dd></div>
            <div><dt>Collection</dt><dd><Link className="link" to={`/collections/${collection.slug}`}>{collection.name}</Link></dd></div>
          </dl>
        </div>
      </div>

      {room && (
        <section className="section wrap pd__room">
          <div className="pd__roomhead">
            <Reveal as="h2" className="h2">See it in a room</Reveal>
            <Link className="link" to={`/inspiration?room=${encodeURIComponent(room.type)}`}>More {room.type.toLowerCase()} ideas <Icon name="arrow" size={18} /></Link>
          </div>
          <RoomScene room={room} current={slug} sizes="92vw" />
        </section>
      )}

      <section className="section section--last wrap">
        <Reveal as="h2" className="h2 pd__related">Goes well with</Reveal>
        <div className="pgrid pgrid--four">
          {getRelated(product).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </>
  );
}
