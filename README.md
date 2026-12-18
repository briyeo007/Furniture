# LIVING SPACES: an interior redesign portfolio

Live site: https://www.ungjunliving.com/

Designed & Developed by Brian Ungjun Yeo.

This is an independent, non-commercial portfolio project and is not affiliated with Living Spaces.

It began as a one-page web publishing class project and is now a multi-page site with a fictional furniture catalogue, style collections, a room gallery and a design service concept.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | Project story and design system |
| `/furniture` | Catalogue with search, category, style and sort |
| `/furniture/:slug` | Product detail, gallery with zoom, related pieces |
| `/collections`, `/collections/:slug` | Four style collections |
| `/services` | Fictional studio and an interactive room brief |
| `/inspiration` | Room gallery with furniture hotspots |
| `/contact` | About the maker |
| `/wishlist` | Saved pieces (LocalStorage) |
| anything else | 404 |

## Run it

```bash
npm install
npm run dev        # development server
npm run build      # production build + one HTML file per route
npm run preview    # serve the production build
npm run lint
npm run test:e2e   # browser tests against the build (needs Google Chrome)
BASE=https://www.ungjunliving.com npm run test:e2e   # the same tests against the live site
```

## Deploy and roll back

Vercel deploys `main` to https://www.ungjunliving.com/ and builds a preview for every other branch.

The tag `pre-expansion-v1` marks the one-page version that was live before 2.0.0. To go back, promote that earlier deployment in Vercel (Deployments, then Promote to Production), or revert the merge commit on `main` with `git revert -m 1 <merge commit>` and push.

## How it is built

React 19, React Router, Sass and Vite.

- The home page is the design reference. Its layout, type, colours and motion come from the original single page; `src/styles/global.scss` holds those values and every subpage uses them.
- `src/data` holds all content. `site.js` also holds the metadata for every page.
- `scripts/prerender.mjs` writes an HTML file with its own title, description and social tags for each route, plus `404.html`, `sitemap.xml` and `robots.txt`. Static hosts can then serve every URL without rewrite rules.
- `tools/renderer` contains the Three.js scenes behind the product and room images. It is not part of the site build.

Image sources and licences are in [CREDITS.md](CREDITS.md).
