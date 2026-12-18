import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./FeatureCollection.scss";

export default function FeatureCollection() {
  const [animRef, isVisible] = useScrollAnimation({ threshold: 0.3 });
  const on = isVisible ? "visible" : "";
  return (
    <section className="fc on-dark" ref={animRef}>
      <Img className="fc__image" name="rooms/living-soft" alt="Cream living room with a bouclé sofa and travertine coffee table" />
      <div className="fc__inner">
        <div className="fc__content">
          <h2 className={`fc__title anim-text ${on}`}>SOFT +<br />MINIMAL</h2>
          <p className={`fc__sub anim-text delay-2 ${on}`}>FOR LIVING</p>
          <Link to="/collections/soft-minimal" className={`fc__btn anim-text delay-3 ${on}`} aria-label="View more of the Soft Minimal collection">View More</Link>
        </div>
      </div>
    </section>
  );
}
