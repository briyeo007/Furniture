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
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setIsOpen(false);
    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
        toggle.current?.focus();
      }
      if (e.key !== "Tab") return;
      const items = [...header.current.querySelectorAll("a, button")];
      const edge = e.shiftKey ? items[0] : items.at(-1);
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? items.at(-1) : items[0]).focus();
    };
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    document.documentElement.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
      document.documentElement.classList.remove("no-scroll");
    };
  }, [isOpen]);

  return (
    <header className={`header ${isOpen ? "header--open" : ""}`} ref={header}>
      <div className="header__inner wrap">
        <Link to="/" className="wordmark" aria-label="LIVING SPACES, home">LIVING SPACES</Link>

        <nav id="site-nav" className="header__nav" aria-label="Main">
          <ul className="header__list">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="header__link" onClick={() => setIsOpen(false)}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__tools">
          <NavLink to="/wishlist" className="header__tool" aria-label={`Wishlist, ${count} ${count === 1 ? "item" : "items"}`}>
            <Icon name="heart" size={24} />
            {count > 0 && <span className="header__count" aria-hidden="true">{count}</span>}
          </NavLink>
          <button
            type="button"
            ref={toggle}
            className="header__menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="site-nav"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className="header__overlay" onClick={() => setIsOpen(false)} />
    </header>
  );
}
