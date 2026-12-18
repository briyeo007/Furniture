import { Link } from "react-router-dom";
import { CREATOR, NAV, SITE } from "../../data/site";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="footer__inner wrap">
        <div className="footer__brand">
          <Link to="/" className="wordmark" aria-label="LIVING SPACES, home">LIVING SPACES</Link>
          <p>{SITE.sampleNotice}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__links">
            {[...NAV, { label: "Wishlist", to: "/wishlist" }].map((item) => (
              <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
        <ul className="footer__links footer__links--maker">
          <li><a href={CREATOR.website} target="_blank" rel="noopener">brianungjun.com<span className="blind"> (opens in a new tab)</span></a></li>
          <li><a href={CREATOR.github} target="_blank" rel="noopener">GitHub<span className="blind"> (opens in a new tab)</span></a></li>
        </ul>
        <div className="footer__legal">
          <p>{SITE.credit}</p>
          <p>{SITE.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
