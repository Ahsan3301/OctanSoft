// Writes a top slice (<name>-top.webp) of each full-length site capture, so pages only
// download and decode the full capture when it is about to scroll. Also writes the list of
// slices to src/content/posters.json, and a phone-sized copy of every slice, capture and
// project thumbnail (used through srcset). Safe to re-run.
// Usage: node scripts/make-posters.mjs
import sharp from "sharp";
import fs from "node:fs";

// Tallest frame each file is shown in (height / width), plus a 10% margin.
// Desktop: .dv-desk is 16/10, SiteFrame goes up to 16/11 (ServiceStack). Phone: 9/19.5.
const DESKTOP = 11 / 16;
const PHONE = 19.5 / 9;
const MARGIN = 1.1;

const stale = (from, to) => !fs.existsSync(to) || fs.statSync(to).mtimeMs < fs.statSync(from).mtimeMs;
const shrink = async (from, w) => {
  const to = from.replace(/\.webp$/, `-${w}.webp`);
  if (stale(from, to)) await sharp(from).resize({ width: w, kernel: "lanczos3" }).webp({ quality: 90, smartSubsample: true, effort: 6 }).toFile(to);
};

const manifest = {};
let topBytes = 0;
let fullBytes = 0;
for (const dir of ["images/v5/dev"]) {
  for (const file of fs.readdirSync(`public/${dir}`).sort()) {
    if (!file.endsWith(".webp") || /-(top|\d+)\.webp$/.test(file)) continue;
    const full = `public/${dir}/${file}`;
    const top = full.replace(/\.webp$/, "-top.webp");
    const { width, height } = await sharp(full).metadata();
    const phone = file.endsWith("-m.webp");
    const ratio = phone ? PHONE : DESKTOP;
    const h = Math.ceil(width * ratio * MARGIN);
    if (height <= h) continue;
    if (stale(full, top)) {
      await sharp(full)
        .extract({ left: 0, top: 0, width, height: h })
        .webp({ quality: 95, smartSubsample: true, effort: 6 })
        .toFile(top);
    }
    await shrink(top, phone ? 210 : 960);
    // Full desktop captures gain nothing at 960px (same weight), so only phone ones are copied.
    if (phone) await shrink(full, 210);
    manifest[`/${dir}/${file}`] = [width, h];
    topBytes += fs.statSync(top).size;
    fullBytes += fs.statSync(full).size;
  }
}
for (const file of fs.readdirSync("public/images/work")) {
  if (!file.endsWith(".webp") || /-\d+\.webp$/.test(file)) continue;
  await shrink(`public/images/work/${file}`, 480);
  await shrink(`public/images/work/${file}`, 800);
}
fs.writeFileSync("src/content/posters.json", `${JSON.stringify(manifest, null, 2)}\n`.replace(/\n/g, "\r\n"));
console.log(`${Object.keys(manifest).length} slices: ${Math.round(topBytes / 1024)} KB (fulls ${Math.round(fullBytes / 1024)} KB)`);
