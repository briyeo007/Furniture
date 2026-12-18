import { Link } from "react-router-dom";
import Img from "../Img/Img";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./Careers.scss";

// The original "Careers" band. There are no jobs to offer here, so it now
// introduces the room brief.
export default function Careers() {
  const [animRef, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const on = isVisible ? "visible" : "";
  return (
    <section className="careers" ref={animRef}>
      <div className="careers__inner">
        <Img className={`careers__image anim-scale ${on}`} name="rooms/dining-japandi" alt="Oval walnut table with six pale chairs under three pendant lights" />
        <div className={`careers__box on-dark anim-slide-right ${on}`}>
          <h2 className={`careers__title anim-text ${on}`}>Room Brief</h2>
          <p className={`careers__desc anim-text delay-1 ${on}`}>
            Not sure where to begin? Choose a room, a style and how you would like it to feel. The brief answers with a palette, a first step and three pieces of furniture that already belong together, so the first decision is made.
          </p>
          <Link to="/services#brief" className={`careers__btn anim-text delay-2 ${on}`} aria-label="View more about the room brief">View More</Link>
        </div>
      </div>
    </section>
  );
}
