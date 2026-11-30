#!/usr/bin/env node
// Copies the Markdown guides from the source portfolio folder into ./content
// and extracts the topic catalog (level, roles, tags, ...) from its index.html.
//
// Usage: node scripts/sync-content.mjs [path-to-portfolio]
// Defaults to $PORTFOLIO_SRC, then ../../portfolio (the sibling workspace folder).

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(process.argv[2] ?? process.env.PORTFOLIO_SRC ?? join(root, "../../portfolio"));
const contentDir = join(root, "content");
const catalogFile = join(root, "src/data/catalog.json");

if (!existsSync(join(src, "index.html"))) {
  console.error(`No portfolio found at ${src} (expected index.html). Pass the path as an argument.`);
  process.exit(1);
}

function* markdownFiles(dir) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith(".") || name === "node_modules") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* markdownFiles(path);
    else if (name.endsWith(".md")) yield path;
  }
}

rmSync(contentDir, { recursive: true, force: true });
let count = 0;
for (const file of markdownFiles(src)) {
  const dest = join(contentDir, relative(src, file));
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(file, dest);
  count++;
}

// The hub page declares `const CATEGORIES = [...]` and `const TOPICS = [...]` in an inline script.
const html = readFileSync(join(src, "index.html"), "utf8");
const pick = (name) => {
  const match = html.match(new RegExp(`const ${name} = (\\[[\\s\\S]*?\\n  \\]);`));
  if (!match) throw new Error(`Could not find ${name} in index.html`);
  return vm.runInNewContext(`(${match[1]})`);
};
const categories = pick("CATEGORIES");
const topics = pick("TOPICS");

for (const t of topics) {
  if (!existsSync(join(contentDir, t.cat, t.slug, "GUIDELINE.md"))) {
    throw new Error(`Catalog topic ${t.cat}/${t.slug} has no GUIDELINE.md`);
  }
}

mkdirSync(dirname(catalogFile), { recursive: true });
writeFileSync(catalogFile, JSON.stringify({ categories, topics }, null, 2) + "\n");
console.log(`Synced ${count} Markdown files and ${topics.length} topics in ${categories.length} categories from ${src}`);
