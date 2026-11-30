// Maps paths inside the portfolio folder to routes on this site.
// Used by the rehype link plugin and by the pages, so both agree on URLs.

import { posix } from "node:path";

const TEMPLATE_DIR = "_templates";

/** Route for a source file such as `rag/grounded-rag-abstention/GUIDELINE.md`, or null if it has no page. */
export function routeForSource(sourcePath) {
  const p = posix.normalize(sourcePath).replace(/^\.\//, "").replace(/\/$/, "");
  const parts = p.split("/");

  if (p === "" || p === "." || p === "README.md" || p === "index.html") return "/";
  if (p === "ROADMAP.md") return "/roadmap/";

  if (parts[0] === TEMPLATE_DIR) {
    if (parts.length === 1 || parts[1] === "README.md") return "/templates/";
    if (parts.length === 2 && parts[1].endsWith(".md")) return `/templates/${templateSlug(parts[1])}/`;
    return null;
  }

  // Category folder or its README: jump to the category on the home page.
  if (parts.length === 1 && !p.includes(".")) return `/#${parts[0]}`;
  if (parts.length === 2 && parts[1] === "README.md") return `/#${parts[0]}`;

  // Project folder, guide, or draft README.
  if (parts.length === 2 && !parts[1].includes(".")) return `/projects/${parts[0]}/${parts[1]}/`;
  if (parts.length === 3 && parts[2] === "GUIDELINE.md") return `/projects/${parts[0]}/${parts[1]}/`;
  if (parts.length === 3 && parts[2] === "README.md") return `/projects/${parts[0]}/${parts[1]}/readme/`;

  return null;
}

/** `OPEN_SOURCE_PLAYBOOK.md` -> `open-source-playbook` */
export function templateSlug(fileName) {
  return fileName.replace(/\.md$/, "").toLowerCase().replace(/_/g, "-");
}

/** Resolve a relative link found in `fromSource` and return the site route, or null. */
export function resolveLink(fromSource, href) {
  const [path, hash] = href.split("#");
  const target = posix.join(posix.dirname(fromSource), path);
  if (target.startsWith("..")) return null;
  const route = routeForSource(target);
  if (!route) return null;
  return hash && !route.includes("#") ? `${route}#${hash}` : route;
}
