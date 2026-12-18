// Runs after `vite build`. Writes one HTML file per route with its own title,
// description, canonical and social tags, so links, crawlers and refreshes work
// on static hosting without rewrites. Unknown URLs fall through to 404.html,
// which Vercel and GitHub Pages serve with a real 404 status.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_PATHS, NOT_FOUND, SITE, getMeta } from "../src/data/site.js";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, (_, start, end) => start + escape(value) + end);
}

function render(meta) {
  const url = SITE.url + (meta.path ?? "/404");
  return [
    [/(<title>)[^<]*(<\/title>)/, meta.title],
    [/(<meta name="description" content=")[^"]*(")/, meta.description],
    [/(<meta name="robots" content=")[^"]*(")/, meta.noindex ? "noindex" : "index, follow"],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [/(<meta property="og:title" content=")[^"]*(")/, meta.title],
    [/(<meta property="og:description" content=")[^"]*(")/, meta.description],
    [/(<meta property="og:url" content=")[^"]*(")/, url],
    [/(<meta property="og:image" content=")[^"]*(")/, SITE.url + (meta.image ?? "/og-image.jpg")],
  ].reduce((html, [pattern, value]) => replace(html, pattern, value), template);
}

// The home page hero is the largest image on first load, so fetch it early.
const base = template.match(/src="([^"]*)assets\//)[1];
const hero = [640, 1080, 1680].map((w) => `${base}images/rooms/hero-${w}.webp ${w}w`).join(", ");
const preloadHero = (html) => html.replace("</head>", `  <link rel="preload" as="image" type="image/webp" imagesrcset="${hero}" imagesizes="100vw" fetchpriority="high" />\n  </head>`);

function write(file, content) {
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  writeFileSync(join(dist, file), content);
}

for (const path of ALL_PATHS) {
  const html = render(getMeta(path));
  write(join(path, "index.html"), path === "/" ? preloadHero(html) : html);
}
write("404.html", render(NOT_FOUND));

const indexed = ALL_PATHS.filter((p) => !getMeta(p).noindex);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`prerender: ${ALL_PATHS.length} pages, 404.html, sitemap.xml, robots.txt`);
