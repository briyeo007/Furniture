import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Seo from "./Seo";

export default function Layout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previous = useRef(pathname);

  // Move focus to the new page so keyboard and screen reader users start at the top.
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Seo pathname={pathname} />
      <Header key={pathname} />
      <main id="main" ref={main} tabIndex={-1} className={pathname === "/" ? "home" : "sub"}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
