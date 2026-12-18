# Living Spaces expansion

Released as 2.0.0 on 18 December 2026. `feature/living-spaces-expansion` is merged into `main` and live at https://www.ungjunliving.com/.

## Analysis and backup
- [x] Review structure, stack, styles, images, animation, Git state and hosting
- [x] Back up the project (Git bundle and archive in `../_backup`, outside the repository)
- [x] Create the feature branch

## Foundations
- [x] Design tokens, type, buttons and spacing
- [x] Shared header, mobile menu, footer, layout and routing
- [x] Self-hosted fonts
- [x] Replace images without a verified licence (see CREDITS.md)

## Pages
- [x] Home
- [x] About
- [x] Furniture
- [x] Product Detail
- [x] Collections and collection detail
- [x] Services
- [x] Inspiration
- [x] Contact
- [x] Wishlist
- [x] 404

## Features
- [x] Search, category and style filters, sorting, all kept in the URL
- [x] Image gallery with zoom
- [x] Wishlist in LocalStorage
- [x] Related products
- [x] Room hotspots
- [x] Interactive room brief
- [x] Active menu item, back, refresh and scroll restoration

## Quality
- [x] Page metadata, sitemap, robots.txt and per-route HTML
- [x] Keyboard use, focus handling, alt text, reduced motion
- [x] Responsive WebP images with lazy loading
- [x] Browser tests at five screen sizes (687 checks passing)

## Design alignment (home page is the reference)
- [x] Restore the original home page layout, type, colours and motion from `main`
- [x] Replace only unlicensed or missing images and copy that could pass for the real retailer
- [x] Load the same four typefaces and weights as the original
- [x] Restyle every subpage with the home page's type scale, boxes, buttons, spacing and reveals
- [x] Compare home with `main` at 390, 820, 1440 and 1920 px

## Release
- [x] Design and feature review by Brian
- [x] Rollback point: tag `pre-expansion-v1` (commit `ef6858b`) and local backups in `../_backup`
- [x] Install, lint, build and test from a fresh clone (687 checks passing)
- [x] Merge into `main` (`72c8ca2`) and deploy to production on Vercel
- [x] Run the same tests against the live site, with hosting checks (728 checks passing)

## Still open
- [ ] Check in Safari and on a real phone; automated tests use Chrome only
- [ ] Decide whether to add a public email address; none was found in the original project
