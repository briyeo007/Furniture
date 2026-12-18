const KINDS = {
  products: { widths: [480, 960], size: [960, 1200] },
  rooms: { widths: [640, 1080, 1680], size: [1680, 1120] },
  photos: { widths: [640, 1280], size: [1280, 853] },
};
// The hero fills wide screens, so it keeps a larger file.
const WIDTH_OVERRIDES = { "rooms/hero": [640, 1080, 2000] };
const SIZE_OVERRIDES = { "rooms/hero": [2000, 1000], "photos/photo-side-table": [1280, 1920], "photos/photo-ochre-lounge": [1280, 720] };

const url = (name, width) => `${import.meta.env.BASE_URL}images/${name}-${width}.webp`;

// name: "products/kumo-armchair-1", "rooms/entry" or "photos/photo-round-table"
export default function Img({ name, alt, sizes = "100vw", eager = false, className }) {
  const kind = KINDS[name.split("/")[0]];
  const widths = WIDTH_OVERRIDES[name] ?? kind.widths;
  const [width, height] = SIZE_OVERRIDES[name] ?? kind.size;
  return (
    <img
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      sizes={sizes}
      srcSet={widths.map((w) => `${url(name, w)} ${w}w`).join(", ")}
      src={url(name, widths[1])}
      width={width}
      height={height}
      alt={alt}
    />
  );
}
