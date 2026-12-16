// Turns raw full-page captures (captures/<site>-desktop|mobile.jpg)
// into web-sized webp files for the device mockups: public/images/v5/dev/<slug>-d.webp / -m.webp.
// Usage: node scripts/optimize-shots.mjs
import sharp from "sharp";
import fs from "node:fs";

const map = {
  "arlington-auto-care": "arlingtonautocaretx",
  "ironclad-cases": "ironcladcases",
  "gobi-overland": "gobi-overland",
  "summerland-pools": "summerlandpools",
  "eaglesight-foundations": "eaglesightfoundations",
  "one-click-bookkeeping": "oneclickbookkeping",
  osobniasistent: "osobniasistent",
  "camille-cares": "camillecares",
  odeeo: "odeeo",
  callvix: "callvix",
  "allexir-365-health": "allexir365health",
  "djhub-network": "djhubnetwork",
  "plethora-farms": "plethorafarms",
  "pvs-consult": "pvsconsult",
  casameza: "casamezamtl",
  "atlas-fireplace": "atlasfireplace",
  "lpb-chauffeurs": "lpbchauffeurs",
};
const src = "captures/";
const out = "public/images/v5/dev/";
fs.mkdirSync(out, { recursive: true });

const ok = [];
for (const [slug, site] of Object.entries(map)) {
  const d = `${src}${site}-desktop.jpg`, m = `${src}${site}-mobile.jpg`;
  if (!fs.existsSync(d)) continue;
  const md = await sharp(d).metadata();
  if (md.height < 1500) { console.log("skip (desktop blocked)", slug); continue; }
  const mm = fs.existsSync(m) ? await sharp(m).metadata() : null;
  const phone = mm && mm.height >= 2500;
  if (!phone) console.log("desktop only (phone capture blocked)", slug);
  // desktop: 1200 wide, at most 6000 tall
  await sharp(d).extract({ left: 0, top: 0, width: md.width, height: Math.min(md.height, 7200) }).resize(1200).webp({ quality: 74 }).toFile(`${out}${slug}-d.webp`);
  // mobile: 420 wide, at most 9000 tall
  if (phone) {
  const mh = Math.min(mm.height, Math.round((9000 * mm.width) / 420));
  await sharp(m).extract({ left: 0, top: 0, width: mm.width, height: mh }).resize(420).webp({ quality: 74 }).toFile(`${out}${slug}-m.webp`);
  }
  // poster for cards/OG where none exists
  const poster = `public/images/work/${slug}.webp`;
  if (!fs.existsSync(poster)) await sharp(d).extract({ left: 0, top: 0, width: md.width, height: Math.round(md.width * 0.625) }).resize(1200).webp({ quality: 78 }).toFile(poster);
  ok.push(slug);
}
console.log("ready:", ok.join(" "));
