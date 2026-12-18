import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./FeatureCollection.scss";

export default function FeatureCollection() {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.3 });
  return (
    <section className="fc on-dark" ref={ref}>
      <Img className="fc__image" name="rooms/living-soft" alt="Cream living room with a bouclé sofa and travertine coffee table" />
      <div className={`fc__content anim-text ${isVisible ? "visible" : ""}`}>
        <h2 className="fc__title">Soft<br />Minimal</h2>
        <p className="fc__sub">Simple rooms you can sink into</p>
        <Link to="/collections/soft-minimal" className="btn btn--light">View Collection</Link>
      </div>
    </section>
  );
}
