// Cloudflare Pages serves dir/index.html at "/dir/" and 308-redirects "/dir".
// The store's canonical URLs have no trailing slash (matching Vercel cleanUrls),
// so move each prerendered dir/index.html to dir.html, which Pages serves at "/dir".
import { readdirSync, renameSync, statSync, rmdirSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? "dist";
let moved = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    walk(path);
    const index = join(path, "index.html");
    try { statSync(index); } catch { continue; }
    renameSync(index, `${path}.html`);
    moved++;
    if (readdirSync(path).length === 0) rmdirSync(path);
  }
}
walk(root);
console.log(`flatten-html: moved ${moved} prerendered pages`);
