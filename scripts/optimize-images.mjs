// Build-time image pipeline: the site ships as a static export, so
// next/image optimization is unavailable at runtime. This script keeps
// public/images inside the performance budget instead: WebP everywhere,
// widths matched to the largest rendered slot, quality tuned per folder.
// Run: npm run optimize:images
import { readdir, stat, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public/images");
const RULES = [
  { dir: "work", maxWidth: 1280, quality: 78 },
  { dir: "reviews", maxWidth: 900, quality: 80 },
  { dir: "brand", maxWidth: 1400, quality: 80, skip: ["logo.webp", "logo-icon.webp"] },
];

let before = 0;
let after = 0;

for (const rule of RULES) {
  const dir = path.join(ROOT, rule.dir);
  for (const name of await readdir(dir)) {
    if (!/\.(png|jpe?g|webp)$/i.test(name)) continue;
    if (rule.skip?.includes(name)) continue;
    const src = path.join(dir, name);
    const dest = path.join(dir, name.replace(/\.(png|jpe?g)$/i, ".webp"));
    const meta = await sharp(src).metadata();
    before += (await stat(src)).size;
    const pipeline = sharp(src).resize({
      width: Math.min(meta.width ?? rule.maxWidth, rule.maxWidth),
      withoutEnlargement: true,
    });
    await pipeline.webp({ quality: rule.quality, effort: 6 }).toFile(dest + ".tmp");
    await unlink(src);
    const { rename } = await import("node:fs/promises");
    await rename(dest + ".tmp", dest);
    after += (await stat(dest)).size;
    console.log(`${rule.dir}/${path.basename(dest)}  ${meta.width}w -> ${Math.min(meta.width ?? 0, rule.maxWidth)}w`);
  }
}

console.log(`\nTotal: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
