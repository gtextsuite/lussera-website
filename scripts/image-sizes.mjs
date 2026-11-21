/**
 * Prepares every photo in public/media in four widths (640, 960, 1280 and 1920 pixels) as
 * name@640.webp and so on, next to the original. Runs automatically before every build and
 * before the local preview, so photos are served ready-made and never resized on request.
 * Only new or changed photos are processed. The prepared files are not stored in git.
 */
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.join(process.cwd(), "public", "media");
const widths = [640, 960, 1280, 1920];
const isSource = (name) => /\.(webp|jpe?g|png)$/i.test(name) && !name.includes("@");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (isSource(entry.name) && !full.includes(`${path.sep}share${path.sep}`)) yield full;
  }
}

const newer = async (a, b) => {
  try {
    return (await stat(a)).mtimeMs > (await stat(b)).mtimeMs;
  } catch {
    return true;
  }
};

let made = 0;
for await (const source of walk(root)) {
  const base = source.replace(/\.(webp|jpe?g|png)$/i, "");
  for (const width of widths) {
    const out = `${base}@${width}.webp`;
    if (!(await newer(source, out))) continue;
    // Never enlarged: a photo narrower than the width is saved at its own size
    await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toFile(out);
    made += 1;
  }
}
console.log(`Photos ready (${made} prepared).`);
