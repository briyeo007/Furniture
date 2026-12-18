// End-to-end checks against the production build, using the installed Chrome.
//   npm run build && npm run test:e2e
// Set BASE to test a deployed URL, SHOTS=dir to keep screenshots.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";
import { preview } from "vite";
import { ALL_PATHS, SITE, getMeta } from "../src/data/site.js";

const VIEWPORTS = { mobile: [390, 844], tablet: [820, 1180], desktop: [1440, 900], wide: [1920, 1080], small: [320, 640] };
const PAGES = ["/", "/about", "/furniture", "/furniture/kumo-armchair", "/collections", "/collections/japandi", "/services", "/inspiration", "/contact", "/wishlist", "/missing-page"];
// A real host answers these with status 404, which is correct and not an error.
const MISSING = ["/missing-page", "/furniture/not-a-product"];
const FONTS = ["Inter Variable", "Playfair Display", "Istok Web", "Italianno"];
const shots = process.env.SHOTS;
if (shots) mkdirSync(shots, { recursive: true });

const server = process.env.BASE ? null : await preview({ preview: { port: 4179, strictPort: false }, logLevel: "error" });
const base = process.env.BASE ?? server.resolvedUrls.local[0].replace(/\/$/, "");
const browser = await chromium.launch({ channel: "chrome" });
const failures = [];
let passed = 0;

function check(name, ok, detail = "") {
  if (ok) passed += 1;
  else {
    failures.push(`${name} ${detail}`);
    console.log("FAIL", name, detail);
  }
}

async function open(size, options = {}) {
  const context = await browser.newContext({ viewport: { width: size[0], height: size[1] }, ...options });
  const page = await context.newPage();
  const errors = [];
  const expected = (url) => MISSING.some((path) => url === base + path);
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && !expected(m.location().url) && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => r.status() >= 400 && !expected(r.url()) && errors.push(`${r.status()} ${r.url()}`));
  return { page, errors, context };
}

const go = (page, path) => page.goto(base + path, { waitUntil: "networkidle" });

async function scrollThrough(page) {
  await page.evaluate(async () => {
    // Reveals replay when you come back to them, so note which ones have run.
    const note = () => document.querySelectorAll(".visible").forEach((el) => { el.dataset.seen = ""; });
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.35) {
      scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      note();
    }
    await new Promise((r) => setTimeout(r, 150));
    note();
  });
  await page.addStyleTag({ content: ".anim-text, .anim-scale, .anim-slide-left, .anim-slide-right { opacity: 1 !important; transform: none !important; transition: none !important; }" });
  // Images inside sliders stay lazy until swiped to, so ask for all of them.
  await page.evaluate(() => document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; }));
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
}

// 1. Every page at every size: layout, images, headings, errors.
async function layout([name, size]) {
  const { page, errors, context } = await open(size);
  let home;
  for (const path of PAGES) {
    errors.length = 0;
    await go(page, path);
    await scrollThrough(page);
    const label = `${name} ${path}`;
    const r = await page.evaluate(() => ({
      overflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - innerWidth,
      broken: [...document.images].filter((i) => i.checkVisibility() && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
      noAlt: document.querySelectorAll("img:not([alt])").length,
      h1: document.querySelectorAll("h1").length,
      hidden: [...document.querySelectorAll("[class*='anim-']")].filter((el) => !("seen" in el.dataset)).length,
      unnamed: [...document.querySelectorAll("a, button")].filter((el) => !(el.getAttribute("aria-label") || el.textContent.trim())).length,
      deadLinks: [...document.querySelectorAll("a")].filter((a) => !a.getAttribute("href") || a.getAttribute("href") === "#").length,
      cut: [...document.querySelectorAll("main h1, main h2, main h3, main p, main .btn")].filter((el) => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && el.checkVisibility() && !el.closest(".slider, .blind, dialog") && !el.classList.contains("blind") && (b.left < -1 || b.right > innerWidth + 1);
      }).map((el) => el.textContent.slice(0, 30)),
      footer: document.querySelector("footer").innerText,
      style: (() => {
        const look = (selector) => [...new Set([...document.querySelectorAll(selector)].filter((el) => el.checkVisibility()).map((el) => { const c = getComputedStyle(el); return [c.fontFamily.split(",")[0], c.fontSize, c.fontWeight, c.backgroundColor, c.color, el.offsetHeight].join(); }))];
        return {
          fonts: [...new Set([...document.querySelectorAll("body *")].filter((el) => el.checkVisibility() && el.innerText?.trim()).map((el) => getComputedStyle(el).fontFamily.split(",")[0].replaceAll('"', "")))],
          buttons: look("main .btn:not(.btn--ghost), main .about__btn"),
          titles: look("main .h2, main .sbs__title").map((t) => t.split(",").slice(0, 3).join()),
          frame: look(".header__inner, .footer__connect, .footer__copy").join("|"),
        };
      })(),
    }));
    check(`${label} no horizontal scroll`, r.overflow <= 0, r.overflow);
    check(`${label} no cut-off text`, r.cut.length === 0, r.cut.join("|"));
    check(`${label} images load`, r.broken.length === 0, r.broken.join(" "));
    check(`${label} alt, h1, names, links`, r.noAlt === 0 && r.h1 === 1 && r.unnamed === 0 && r.deadLinks === 0, JSON.stringify([r.noAlt, r.h1, r.unnamed, r.deadLinks]));
    check(`${label} every reveal runs`, r.hidden === 0, r.hidden);
    if (path === "/") home = r.style;
    check(`${label} uses only the home page typefaces`, r.style.fonts.every((f) => FONTS.includes(f)), r.style.fonts.join());
    check(`${label} buttons match home`, r.style.buttons.every((b) => home.buttons.includes(b)), [r.style.buttons, home.buttons].join(" vs "));
    check(`${label} section titles match home`, r.style.titles.every((t) => home.titles.includes(t)), [r.style.titles, home.titles].join(" vs "));
    check(`${label} header and footer match home`, r.style.frame === home.frame, [r.style.frame, home.frame].join(" vs "));
    check(`${label} footer notices`, r.footer.includes(SITE.credit) && r.footer.includes(SITE.disclaimer));
    check(`${label} no console errors`, errors.length === 0, errors.join(" | "));
    if (shots) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
      await page.screenshot({ path: `${shots}/${name}${path.replaceAll("/", "_")}.jpg`, fullPage: true, type: "jpeg", quality: 75 });
    }
  }
  await context.close();
}

// A deployed site must also send the right status, HTML and headers.
async function hosting() {
  if (!process.env.BASE) return;
  for (const path of ALL_PATHS) {
    const r = await fetch(base + path);
    const html = await r.text();
    check(`host ${path}`, r.status === 200 && html.includes(`<title>${getMeta(path).title.replace(/&/g, "&amp;")}</title>`), r.status);
  }
  for (const path of MISSING) check(`host 404 ${path}`, (await fetch(base + path)).status === 404);
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  check("host sitemap", sitemap.includes(`${SITE.url}/furniture/kumo-armchair`));
  check("host robots", (await (await fetch(`${base}/robots.txt`)).text()).includes("Sitemap:"));
  check("host social image", (await fetch(`${base}/og-image.jpg`)).headers.get("content-type") === "image/jpeg");
}

// 2. Every route (all products and collections) renders with the right metadata.
async function routes() {
  const { page, errors, context } = await open(VIEWPORTS.desktop);
  const links = new Set();
  for (const path of ALL_PATHS) {
    await go(page, path);
    const meta = await page.evaluate(() => ({
      title: document.title,
      canonical: document.querySelector("link[rel=canonical]").href,
      h1: document.querySelector("h1").textContent,
      links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href").split(/[?#]/)[0]),
    }));
    meta.links.forEach((l) => links.add(l));
    check(`route ${path}`, meta.title === getMeta(path).title && meta.canonical === SITE.url + path && !meta.h1.includes("empty"), JSON.stringify(meta.title));
  }
  const unknown = [...links].filter((l) => !ALL_PATHS.includes(l.replace(/(.)\/$/, "$1")));
  check("internal links all resolve", unknown.length === 0, unknown.join(" "));
  check("routes without errors", errors.length === 0, errors.join(" | "));
  await context.close();
}

// 3. Catalogue: search, filters, sort, URL state, back, refresh.
async function catalogue() {
  const { page, errors, context } = await open(VIEWPORTS.desktop);
  const names = () => page.locator(".pcard__name").allTextContents();
  const prices = async () => (await page.locator(".pcard__price").allTextContents()).map((t) => Number(t.replace(/\D/g, "")));
  const shows = (n) => page.waitForFunction((count) => document.querySelectorAll(".pcard").length === count, n);
  await go(page, "/furniture");
  check("catalogue shows 24", (await names()).length === 24);
  await page.getByLabel("Search furniture").fill("oak");
  await page.waitForURL(/q=oak/);
  await page.waitForFunction(() => document.querySelectorAll(".pcard").length < 24);
  const oak = await names();
  check("search narrows", oak.length > 0 && oak.length < 24 && oak.includes("Sora Daybed"), oak.join());
  await page.getByLabel("Search furniture").fill("zzz");
  await page.getByRole("heading", { name: "Nothing matches that yet" }).waitFor();
  await page.locator(".shelf__empty").getByRole("button", { name: "Clear filters" }).click();
  await shows(24);
  check("clear empties the search box", (await page.getByLabel("Search furniture").inputValue()) === "");
  await page.getByRole("button", { name: /^Chairs/ }).click();
  await shows(4);
  check("category filter", (await names()).length === 4);
  await page.getByLabel("Style").selectOption("japandi");
  await shows(1);
  check("category + style", (await names()).join() === "Tala Dining Chair", (await names()).join());
  await page.getByLabel("Style").selectOption("");
  await shows(4);
  await page.getByLabel("Sort").selectOption("price-asc");
  await page.waitForURL(/sort=price-asc/);
  let p = await prices();
  check("sort low to high", p.every((v, i) => !i || p[i - 1] <= v), p.join());
  await page.getByLabel("Sort").selectOption("price-desc");
  await page.waitForURL(/sort=price-desc/);
  p = await prices();
  check("sort high to low", p.every((v, i) => !i || p[i - 1] >= v), p.join());
  await page.getByLabel("Sort").selectOption("name");
  await page.waitForURL(/sort=name/);
  const sorted = await names();
  check("sort by name", sorted.join() === [...sorted].sort().join());

  await page.reload({ waitUntil: "networkidle" });
  check("refresh keeps filters", (await names()).join() === sorted.join() && page.url().includes("category=Chairs"));
  await page.evaluate(() => scrollTo(0, 300));
  await page.waitForFunction(() => scrollY === 300);
  await page.getByRole("link", { name: "Kumo Armchair" }).click();
  await page.getByRole("heading", { level: 1, name: "Kumo Armchair" }).waitFor();
  check("new page starts at top", (await page.evaluate(() => scrollY)) === 0);
  check("focus moves to new page", (await page.evaluate(() => document.activeElement.id)) === "main");
  check("active menu on detail page", (await page.locator(".header__nav-link.active").textContent()) === "Furniture");
  await page.goBack();
  await page.locator(".pcard").first().waitFor();
  await page.waitForFunction(() => Math.abs(scrollY - 300) < 5, null, { timeout: 5000 }).catch(() => {});
  check("back restores filters and scroll", (await names()).join() === sorted.join() && Math.abs((await page.evaluate(() => scrollY)) - 300) < 5, await page.evaluate(() => scrollY));
  check("catalogue without errors", errors.length === 0, errors.join(" | "));
  await context.close();
}

// 4. Wishlist, gallery zoom, related products, room dialog, brief.
async function features() {
  const { page, errors, context } = await open(VIEWPORTS.desktop);
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("living-spaces:wishlist")));
  await go(page, "/furniture");
  await page.getByRole("button", { name: "Save Kumo Armchair to wishlist" }).click();
  await page.getByRole("button", { name: "Save Marlowe Sofa to wishlist" }).click();
  check("wishlist in localStorage", (await saved()).join() === "kumo-armchair,marlowe-sofa");
  check("header count", (await page.locator(".header__count").textContent()) === "2");
  await page.reload({ waitUntil: "networkidle" });
  check("wishlist survives refresh", (await page.getByRole("button", { name: "Save Kumo Armchair to wishlist" }).getAttribute("aria-pressed")) === "true");
  await page.locator(".header__user").click();
  await page.getByRole("heading", { level: 1, name: "Wishlist" }).waitFor();
  check("wishlist page", (await page.locator(".pcard").count()) === 2 && (await page.locator(".wl__bar").textContent()).includes("$2,730"));
  await page.getByRole("button", { name: "Save Kumo Armchair to wishlist" }).click();
  check("remove one", (await page.locator(".pcard").count()) === 1);
  await page.getByRole("button", { name: "Remove all" }).click();
  await page.getByRole("heading", { name: "No saved pieces yet" }).waitFor();
  check("remove all", (await saved()).length === 0);
  await page.evaluate(() => localStorage.setItem("living-spaces:wishlist", "{broken"));
  await page.reload({ waitUntil: "networkidle" });
  check("corrupt storage is ignored", await page.getByRole("heading", { name: "No saved pieces yet" }).isVisible());

  await go(page, "/furniture/kumo-armchair");
  check("related products", (await page.locator(".pgrid--four .pcard").count()) === 4 && !(await page.locator(".pgrid--four").textContent()).includes("Kumo"));
  await page.getByRole("button", { name: "Show image 2 of 3" }).click();
  check("thumbnail switches image", (await page.locator(".gal__main img").getAttribute("src")).includes("kumo-armchair-2"));
  await page.locator(".gal__main").click();
  await page.getByRole("button", { name: "Zoom in" }).click();
  check("zoom enlarges", await page.locator(".zoom__stage--in").isVisible());
  await page.keyboard.press("ArrowRight");
  check("arrow key changes image", (await page.locator(".zoom__stage img").getAttribute("src")).includes("kumo-armchair-3"));
  await page.keyboard.press("Escape");
  check("escape closes zoom", !(await page.locator(".zoom").isVisible()));

  await go(page, "/inspiration");
  await page.getByRole("button", { name: /^Bedroom/ }).first().click();
  await page.waitForFunction(() => document.querySelectorAll(".rooms__item").length === 3);
  check("room filter", (await page.locator(".rooms__item").count()) === 3 && page.url().includes("room=Bedroom"));
  await page.locator(".rooms__item button").first().click();
  const title = await page.locator("#look-title").textContent();
  await page.getByRole("button", { name: "Next room" }).click();
  check("next room", (await page.locator("#look-title").textContent()) !== title);
  const ratio = () => page.evaluate(() => [...document.querySelectorAll(".scene")].filter((s) => s.querySelector(".spot")?.checkVisibility()).map((s) => s.clientWidth / s.clientHeight));
  check("room picture is not cropped under its markers", (await ratio()).every((r) => Math.abs(r - 1.5) < 0.01), (await ratio()).join());
  await page.locator(".look .spot").first().click();
  await page.locator(".pd__name").waitFor();
  check("hotspot opens product", page.url().includes("/furniture/"));

  await go(page, "/collections/japandi");
  check("collection picture is not cropped under its markers", (await ratio()).every((r) => Math.abs(r - 1.5) < 0.01), (await ratio()).join());

  await go(page, "/services");
  await page.getByRole("radio", { name: "Bedroom" }).check({ force: true });
  await page.getByRole("radio", { name: "Mid-Century" }).check({ force: true });
  check("room brief updates", (await page.locator(".brief__summary").textContent()).includes("bedroom in the Mid-Century") && (await page.locator(".brief__pieces").textContent()).includes("Palmer Bed"));

  await go(page, "/furniture/not-a-product");
  check("unknown product shows 404", (await page.locator("h1").textContent()) === "This room is still empty" && (await page.title()).startsWith("Page Not Found"));
  check("features without errors", errors.length === 0, errors.join(" | "));
  await context.close();
}

// 5. Mobile menu, touch slider, keyboard, reduced motion, blocked storage.
async function mobile() {
  const { page, errors, context } = await open(VIEWPORTS.mobile, { hasTouch: true, isMobile: true });
  await go(page, "/");
  const menu = page.locator(".header__menu");
  check("menu closed links are hidden", !(await page.locator(".header__nav").isVisible()));
  await menu.click();
  await page.locator(".header__nav").waitFor({ state: "visible" });
  check("menu opens", (await menu.getAttribute("aria-expanded")) === "true" && (await page.locator(".header__nav").isVisible()));
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
  if (shots) await page.screenshot({ path: `${shots}/menu.jpg`, type: "jpeg" });
  for (let i = 0; i < 12; i += 1) await page.keyboard.press("Tab");
  check("focus stays in menu", await page.evaluate(() => Boolean(document.activeElement.closest(".header"))));
  await page.keyboard.press("Escape");
  check("escape closes menu", (await menu.getAttribute("aria-expanded")) === "false" && (await page.evaluate(() => document.activeElement.className.includes("header__menu"))));
  await menu.click();
  await page.locator(".header__nav-link", { hasText: "Collections" }).click();
  await page.getByRole("heading", { level: 1, name: "Four ways to live" }).waitFor();
  check("menu closes after navigation", (await menu.getAttribute("aria-expanded")) === "false" && !(await page.evaluate(() => document.documentElement.classList.contains("no-scroll"))));
  await go(page, "/");
  await page.locator(".hero__dot").nth(2).click();
  await page.waitForFunction(() => document.querySelector(".hero__track").scrollLeft > 600);
  check("slider dots", (await page.locator(".hero__dot").nth(2).getAttribute("aria-current")) === "true");
  await go(page, "/");
  await page.locator(".careers__btn").scrollIntoViewIfNeeded();
  await page.locator(".careers__btn").click();
  await page.locator("#brief").waitFor();
  await page.waitForFunction(() => Math.abs(document.querySelector("#brief-title").getBoundingClientRect().top) < innerHeight, null, { timeout: 5000 }).catch(() => {});
  check("room brief link lands on the brief", await page.locator("#brief-title").evaluate((el) => { const t = el.getBoundingClientRect().top; return t > 85 && t < innerHeight; }));
  check("mobile without errors", errors.length === 0, errors.join(" | "));
  await context.close();

  const reduced = await open(VIEWPORTS.desktop, { reducedMotion: "reduce" });
  await reduced.page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } }));
  await go(reduced.page, "/furniture");
  await reduced.page.getByRole("button", { name: "Save Kumo Armchair to wishlist" }).click();
  check("wishlist works with storage blocked", (await reduced.page.locator(".header__count").textContent()) === "1");
  await go(reduced.page, "/");
  await reduced.page.keyboard.press("Tab");
  check("skip link is first", (await reduced.page.evaluate(() => document.activeElement.className)) === "skip");
  await reduced.context.close();
}

try {
  const jobs = [...Object.entries(VIEWPORTS).map((v) => layout(v)), hosting(), routes(), catalogue(), features(), mobile()];
  (await Promise.allSettled(jobs)).forEach((r) => r.status === "rejected" && check("test run", false, r.reason.message));
} finally {
  await browser.close();
  await server?.close();
}
console.log(`${passed} passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
