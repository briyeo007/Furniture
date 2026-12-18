// Shared site facts and page metadata. Also imported by scripts/prerender.mjs,
// so this file must stay free of browser and Vite APIs.
import { PRODUCTS, getProduct } from "./products.js";
import { COLLECTIONS, getCollection } from "./collections.js";

export const SITE = {
  name: "LIVING SPACES",
  url: "https://www.ungjunliving.com",
  disclaimer: "This is an independent, non-commercial portfolio project and is not affiliated with Living Spaces.",
  credit: "Designed & Developed by Brian Ungjun Yeo.",
  sampleNotice: "Concept pieces with example prices. Nothing on this site is for sale.",
};

export const CREATOR = {
  name: "Brian Ungjun Yeo",
  role: "Web Publisher & Front-End Developer",
  website: "https://www.brianungjun.com/",
  github: "https://github.com/briyeo007",
};

export const NAV = [
  { label: "Furniture", to: "/furniture" },
  { label: "Collections", to: "/collections" },
  { label: "Inspiration", to: "/inspiration" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Wishlist", to: "/wishlist" },
];

const SUFFIX = "LIVING SPACES Redesign Portfolio";

const PAGES = {
  "/": { title: `LIVING SPACES | Interior Redesign Portfolio by ${CREATOR.name}`, description: "An independent furniture and interior website concept designed and developed by Brian Ungjun Yeo. A non-commercial portfolio project." },
  "/about": { title: `About the Project | ${SUFFIX}`, description: "How a web publishing class project became an original multi-page redesign: the concept, the design system and the process." },
  "/furniture": { title: `Furniture | ${SUFFIX}`, description: "Browse 24 fictional furniture designs. Search, filter by category and style, sort, and save favourites. Concept pieces, not for sale." },
  "/collections": { title: `Collections | ${SUFFIX}`, description: "Four interior styles, Modern Traditional, Japandi, Mid-Century and Soft Minimal, each with its own palette, rooms and pieces." },
  "/inspiration": { title: `Inspiration | ${SUFFIX}`, description: "A gallery of living rooms, bedrooms, dining rooms and small spaces, with hotspots that link to the furniture in each scene." },
  "/services": { title: `Design Services Concept | ${SUFFIX}`, description: "A fictional interior design service, with an interactive room brief that suggests a palette and furniture. Concept only." },
  "/contact": { title: `Contact the Maker | ${SUFFIX}`, description: "Get in touch with Brian Ungjun Yeo, web publisher and front-end developer, about collaboration and web projects." },
  "/wishlist": { title: `Wishlist | ${SUFFIX}`, description: "Pieces you have saved in this browser.", noindex: true },
};

export const NOT_FOUND = { title: `Page Not Found | ${SUFFIX}`, description: "This page does not exist.", noindex: true };

export function getMeta(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (PAGES[path]) return { ...PAGES[path], path };
  const [, section, slug, extra] = path.split("/");
  if (slug && !extra) {
    const product = section === "furniture" && getProduct(slug);
    if (product) return { title: `${product.name} | ${SUFFIX}`, description: `${product.blurb} A fictional concept piece from an independent portfolio project.`, image: `/images/products/${slug}-1-960.webp`, path };
    const collection = section === "collections" && getCollection(slug);
    if (collection) return { title: `${collection.name} Collection | ${SUFFIX}`, description: collection.intro, path };
  }
  return { ...NOT_FOUND, path };
}

export const ALL_PATHS = [
  ...Object.keys(PAGES),
  ...PRODUCTS.map((p) => `/furniture/${p.slug}`),
  ...COLLECTIONS.map((c) => `/collections/${c.slug}`),
];
