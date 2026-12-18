import { Link, useParams } from "react-router-dom";
import Icon from "../components/Icon/Icon";
import Img from "../components/Img/Img";
import Palette from "../components/Palette/Palette";
import ProductCard from "../components/ProductCard/ProductCard";
import RoomScene from "../components/RoomScene/RoomScene";
import { COLLECTIONS, getCollection } from "../data/collections";
import { filterProducts } from "../data/products";
import { ROOMS } from "../data/rooms";
import NotFound from "./NotFound";
import Reveal from "../components/Reveal/Reveal";
import "./CollectionDetail.scss";

export default function CollectionDetail() {
  const { slug } = useParams();
  const collection = getCollection(slug);
  if (!collection) return <NotFound />;
  const next = COLLECTIONS[(COLLECTIONS.indexOf(collection) + 1) % COLLECTIONS.length];
  const room = ROOMS.find((r) => r.image === collection.image);

  return (
    <>
      <header className="cd wrap">
        <div>
          <Link className="link cd__back" to="/collections"><Icon name="back" size={18} /> All collections</Link>
          <Reveal as="h1" className="h1" key={slug}>{collection.name}</Reveal>
        </div>
        <p className="cd__tagline">{collection.tagline}</p>
      </header>
      <div className="cd__scene"><RoomScene room={room} sizes="92vw" eager /></div>

      <section className="cd__story section wrap">
        <p className="cd__lead">{collection.story}</p>
        <div>
          <h2 className="h3">Rules of thumb</h2>
          <ul className="cd__notes">{collection.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>

      <section className="section wrap" aria-label={`${collection.name} palette`}>
        <Palette colors={collection.palette} large />
      </section>

      <section className="section wrap">
        <Reveal as="h2" className="h2 cd__pieces">The pieces</Reveal>
        <div className="pgrid pgrid--three">
          {filterProducts({ style: slug }).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <Link to={`/collections/${next.slug}`} className="cd__next on-dark">
        <Img name={next.image} alt="" />
        <span className="cd__nextbody">Next collection<strong className="h1">{next.name}</strong><span className="btn">View More</span></span>
      </Link>
    </>
  );
}
