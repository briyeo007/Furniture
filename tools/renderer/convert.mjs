// Converts rendered PNGs (and optional photos) to the WebP sizes the site uses.
//   node convert.mjs <render folder> [photo folder]
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const [, , renders, photos, target = "../../public"] = process.argv;
const out = resolve(target);
for (const dir of ["products", "rooms", "photos"]) mkdirSync(join(out, "images", dir), { recursive: true });

// The dusk scene is lifted a little so the title sits on a warmer wall.
const brightness = (file) => (file.endsWith("room-hero.png") ? 1.25 : 1);

const jobs = readdirSync(renders).filter((f) => f.endsWith(".png")).map((f) => {
  const room = f.startsWith("room-");
  return { file: join(renders, f), name: `${room ? "rooms" : "products"}/${f.replace(/^room-|\.png$/g, "")}`, widths: f === "room-hero.png" ? [640, 1080, 2000] : room ? [640, 1080, 1680] : [480, 960] };
});
if (photos && existsSync(photos)) {
  for (const f of readdirSync(photos)) jobs.push({ file: join(photos, f), name: `photos/${f.replace(/\.jpg$/, "")}`, widths: [640, 1280] });
}

for (const { file, name, widths } of jobs) {
  await Promise.all(widths.map((width) => sharp(file).resize({ width }).modulate({ brightness: brightness(file) }).webp({ quality: 80, effort: 6 }).toFile(join(out, "images", `${name}-${width}.webp`))));
}
const hero = join(renders, "room-hero.png");
if (existsSync(hero)) await sharp(hero).resize(1200, 630, { position: "centre" }).modulate({ brightness: brightness(hero) }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(out, "og-image.jpg"));
console.log(`${jobs.length} images converted`);
