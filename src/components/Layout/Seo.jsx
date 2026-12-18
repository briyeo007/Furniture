import { useEffect } from "react";
import { SITE, getMeta } from "../../data/site";

const set = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value);

// The same values are written into each page's HTML at build time by
// scripts/prerender.mjs; this keeps them right during in-app navigation.
export default function Seo({ pathname }) {
  useEffect(() => {
    const meta = getMeta(pathname);
    const url = SITE.url + meta.path;
    document.title = meta.title;
    set('meta[name="description"]', "content", meta.description);
    set('meta[name="robots"]', "content", meta.noindex ? "noindex" : "index, follow");
    set('link[rel="canonical"]', "href", url);
    set('meta[property="og:title"]', "content", meta.title);
    set('meta[property="og:description"]', "content", meta.description);
    set('meta[property="og:url"]', "content", url);
    set('meta[property="og:image"]', "content", SITE.url + (meta.image ?? "/og-image.jpg"));
  }, [pathname]);
  return null;
}
