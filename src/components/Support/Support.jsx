import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./Support.scss";

// The original "We support LA" band, now introducing the maker of the site.
export default function Support() {
  const [animRef, isVisible] = useScrollAnimation({ threshold: 0.3 });
  const on = isVisible ? "visible" : "";
  return (
    <section className="support on-dark" ref={animRef}>
      <Img className="support__image" name="rooms/living-traditional" alt="" />
      <div className="support__inner">
        <div className="support__overlay">
          <h2 className={`support__title anim-text ${on}`}>MADE BY BRIAN</h2>
          <p className={`support__desc anim-text delay-1 ${on}`}>Designed and developed by<br className="mobile-br" /> Brian Ungjun Yeo</p>
          <Link to="/contact" className={`support__btn anim-text delay-2 ${on}`} aria-label="Learn more about the maker">Learn More</Link>
        </div>
      </div>
    </section>
  );
}
