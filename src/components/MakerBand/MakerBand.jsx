import { Link } from "react-router-dom";
import Img from "../Img/Img";
import { CREATOR } from "../../data/site";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./MakerBand.scss";

export default function MakerBand() {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.3 });
  return (
    <section className="maker on-dark" ref={ref}>
      <Img className="maker__image" name="rooms/living-traditional" alt="" />
      <div className={`maker__inner anim-text ${isVisible ? "visible" : ""}`}>
        <h2 className="maker__title">Made by Brian</h2>
        <p className="maker__desc">This site is a portfolio piece by {CREATOR.name}, web publisher and front-end developer.</p>
        <Link to="/contact" className="btn btn--light">Work Together</Link>
      </div>
    </section>
  );
}
