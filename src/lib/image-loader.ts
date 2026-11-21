/**
 * Photos are prepared in four widths before each build (scripts/image-sizes.mjs).
 * This picks the smallest prepared width that is at least as wide as the browser needs,
 * so every photo is served ready-made, straight from the network edge.
 */
const widths = [640, 960, 1280, 1920];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/media/") || !/\.(webp|jpe?g|png)$/i.test(src)) return src;
  const size = widths.find((w) => w >= width) ?? widths[widths.length - 1];
  return src.replace(/\.(webp|jpe?g|png)$/i, `@${size}.webp`);
}
