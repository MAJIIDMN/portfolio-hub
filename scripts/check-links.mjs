#!/usr/bin/env node
// Fails if any internal link or in-page anchor in dist/ points nowhere.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const pages = [];
(function walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n.endsWith(".html")) pages.push(p);
  }
})(dist);

const ids = new Map(pages.map((p) => [p, new Set([...readFileSync(p, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const fileFor = (path) => {
  const clean = decodeURIComponent(path);
  const candidates = [join(dist, clean), join(dist, clean, "index.html")];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
};

let bad = 0;
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (/^(https?:|mailto:|\/\/)/.test(href)) continue;
    const [path, hash] = href.split("#");
    const target = path ? fileFor(path) : page;
    if (!target) { console.log(`${page.replace(dist, "/")}: missing page ${href}`); bad++; continue; }
    if (hash && target.endsWith(".html") && !ids.get(target)?.has(decodeURIComponent(hash))) {
      console.log(`${page.replace(dist, "/")}: missing anchor ${href}`); bad++;
    }
  }
}
console.log(`Checked ${pages.length} pages: ${bad} broken link(s).`);
process.exit(bad ? 1 : 0);
