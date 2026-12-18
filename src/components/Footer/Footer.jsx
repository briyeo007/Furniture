import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import { CREATOR, SITE } from "../../data/site";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="footer__inner">
        <div className="footer__logo">
          <Link to="/"><span className="blind">LIVING SPACES, home</span></Link>
        </div>
        <p className="footer__connect">Connect With Me</p>
        <ul className="footer__social">
          <li><a href={CREATOR.website} className="footer__social-icon" aria-label="brianungjun.com (opens in a new tab)" target="_blank" rel="noopener"><Icon name="globe" /></a></li>
          <li><a href={CREATOR.github} className="footer__social-icon" aria-label="GitHub (opens in a new tab)" target="_blank" rel="noopener"><Icon name="github" /></a></li>
        </ul>
        <p className="footer__copy">{SITE.credit}</p>
        <p className="footer__session">{SITE.disclaimer}</p>
      </div>
    </footer>
  );
}
