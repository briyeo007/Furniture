import { useRef, useState } from "react";
import Icon from "../Icon/Icon";
import Img from "../Img/Img";
import "./Gallery.scss";

export default function Gallery({ product }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const dialog = useRef(null);
  const images = product.alts.map((alt, i) => ({ alt, name: `products/${product.slug}-${i + 1}` }));
  const current = images[index];

  const show = (i) => {
    setIndex((i + images.length) % images.length);
    setZoomed(false);
  };
  const track = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`);
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  };

  return (
    <div className="gal">
      <button type="button" className="gal__main" onClick={() => dialog.current.showModal()} aria-label={`Enlarge image: ${current.alt}`}>
        <Img key={current.name} name={current.name} alt={current.alt} sizes="(min-width: 1024px) 48vw, 92vw" eager />
        <span className="gal__expand"><Icon name="expand" size={20} /></span>
      </button>
      <div className="gal__thumbs" role="group" aria-label="Product images">
        {images.map((img, i) => (
          <button key={img.name} type="button" aria-label={`Show image ${i + 1} of ${images.length}`} aria-current={i === index} onClick={() => show(i)}>
            <Img name={img.name} alt="" sizes="110px" />
          </button>
        ))}
      </div>

      <dialog ref={dialog} className="zoom" aria-label={`${product.name} images`} onKeyDown={onKeyDown} onClose={() => setZoomed(false)}>
        <button type="button" className={`zoom__stage ${zoomed ? "zoom__stage--in" : ""}`} aria-label={zoomed ? "Zoom out" : "Zoom in"} onClick={(e) => { if (e.detail) track(e); setZoomed(!zoomed); }} onPointerMove={zoomed ? track : undefined}>
          <span style={{ transformOrigin: origin }}><Img name={current.name} alt={current.alt} sizes="960px" eager /></span>
        </button>
        <div className="zoom__bar">
          <button type="button" aria-label="Previous image" onClick={() => show(index - 1)}><Icon name="back" /></button>
          <span role="status">{index + 1} / {images.length}</span>
          <button type="button" aria-label="Next image" onClick={() => show(index + 1)}><Icon name="arrow" /></button>
          <button type="button" aria-label="Close images" onClick={() => dialog.current.close()}><Icon name="close" /></button>
        </div>
      </dialog>
    </div>
  );
}
