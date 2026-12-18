# Living Spaces expansion

Branch: `feature/living-spaces-expansion`. Not merged into `main` and not deployed to production.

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

## Before going live (needs Brian)
- [ ] Review the branch preview
- [ ] Merge into `main` to deploy
- [ ] Decide whether to add a public email address; none was found in the original project
