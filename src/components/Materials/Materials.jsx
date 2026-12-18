import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./Materials.scss";

export default function Materials() {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const on = isVisible ? "visible" : "";
  return (
    <section className="mat" ref={ref}>
      <Img className={`mat__image anim-scale ${on}`} name="rooms/materials" alt="Fabric, timber and stone samples laid out on a pale surface" />
      <div className={`mat__box on-dark anim-slide-left ${on}`}>
        <h2 className="mat__title">Start with Materials</h2>
        <p className="mat__desc">
          Walnut, oak, bouclé, travertine, brass. The whole site shares one sample board, so any piece sits comfortably beside any other.
        </p>
        <Link to="/services" className="btn btn--light">Build a Room Brief</Link>
      </div>
    </section>
  );
}
