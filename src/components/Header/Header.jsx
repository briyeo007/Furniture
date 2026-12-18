import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Icon from "../Icon/Icon";
import { NAV } from "../../data/site";
import { useWishlist } from "../../lib/wishlist";
import "./Header.scss";

// Layout remounts the header on every page change, which also closes the menu.
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const count = useWishlist().length;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggle.current?.focus();
      }
      if (e.key !== "Tab") return;
      // The logo sits behind the open panel, so it is left out of the loop.
      const items = [...header.current.querySelectorAll(".header__icons a, button, .header__nav a")].filter((el) => el.checkVisibility());
      const at = items.indexOf(document.activeElement);
      const next = at < 0 ? 0 : (at + (e.shiftKey ? -1 : 1) + items.length) % items.length;
      e.preventDefault();
      items[next].focus();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("no-scroll");
    };
  }, [isOpen]);

  return (
    <header className={`header ${isOpen ? "header--menu-open" : ""}`} ref={header}>
      <div className="header__inner">
        <div className="header__logo">
          <Link to="/"><span className="blind">LIVING SPACES, home</span></Link>
        </div>
        <div className="header__icons">
          <Link to="/wishlist" className="header__user" aria-label={`Wishlist, ${count} ${count === 1 ? "item" : "items"}`}>
            <Icon name="heart" size={34} />
            {count > 0 && <span className="header__count" aria-hidden="true">{count}</span>}
          </Link>
          <button
            type="button"
            ref={toggle}
            className={`header__menu ${isOpen ? "header__menu--open" : ""}`}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="site-nav"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="header__menu-bar" />
            <span className="header__menu-bar" />
          </button>
        </div>
      </div>

      <nav id="site-nav" className={`header__nav ${isOpen ? "header__nav--open" : ""}`} aria-label="Main">
        <ul className="header__nav-list">
          {NAV.map((item) => (
            <li key={item.to} className="header__nav-item">
              <NavLink to={item.to} className="header__nav-link" onClick={() => setIsOpen(false)}>
                {item.label}{item.to === "/wishlist" && count > 0 ? ` (${count})` : ""}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className={`header__overlay ${isOpen ? "header__overlay--open" : ""}`} onClick={() => setIsOpen(false)} />
    </header>
  );
}
