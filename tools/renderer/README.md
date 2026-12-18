# Furniture renderer

The code that produced `public/images/products` and `public/images/rooms`. It is kept for reference and is not used by the site build.

- `kit.js`: procedural materials and geometry helpers
- `models.js`: the 24 furniture designs and room props, in metres
- `rooms.js`: room scenes, cameras and light
- `main.js`: path tracing and export of product dimensions and hotspot positions
- `render.mjs`: renders every job in `jobs.json` with a local Chrome
- `convert.mjs`: resizes the PNGs to WebP in `public/images`

```bash
cd tools/renderer
npm install
node render.mjs jobs.json out
node convert.mjs out
```

A dedicated GPU is strongly recommended; the full set takes about 45 minutes on an RTX 4070 SUPER.
