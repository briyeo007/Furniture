import { Link } from "react-router-dom";
import Img from "../components/Img/Img";
import "./NotFound.scss";

export default function NotFound() {
  return (
    <section className="nf">
      <Img className="nf__image" name="rooms/empty" alt="Nearly empty room with a single black chair and pendant lights" eager />
      <div className="nf__body on-dark">
        <p className="nf__code">404</p>
        <h1 className="h2">This room is still empty</h1>
        <p>The page you’re looking for has moved or never existed.</p>
        <div className="nf__links">
          <Link className="btn" to="/">Back to Home</Link>
          <Link className="btn btn--ghost" to="/furniture">Browse Furniture</Link>
        </div>
      </div>
    </section>
  );
}
