// Runs after `next build`. On Windows the export writes route prefetch files as
// folders (__next.work/__PAGE__.txt) while the browser asks for dotted names
// (__next.work.__PAGE__.txt), so every link prefetch 404s and page changes are slow.
// Adds the dotted copies. Does nothing where the names are already right.
import fs from "node:fs";
import path from "node:path";

let added = 0;
const flatten = (dir, name, home) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const from = path.join(dir, e.name);
    const dotted = `${name}.${e.name}`;
    if (e.isDirectory()) flatten(from, dotted, home);
    else if (!fs.existsSync(path.join(home, dotted))) {
      fs.copyFileSync(from, path.join(home, dotted));
      added++;
    }
  }
};
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next" || e.name === "assets-v2") continue;
    const full = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) flatten(full, e.name, dir);
    else walk(full);
  }
};
walk("out");
console.log(`prefetch files: ${added} dotted copies added`);
