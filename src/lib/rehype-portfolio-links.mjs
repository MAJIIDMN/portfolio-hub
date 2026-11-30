// Rewrites relative links in the portfolio Markdown to site routes.
//
// The draft READMEs reference files that only exist once a project repo is built
// (CONTRIBUTING.md, docs/RUNBOOK.md, ...). Those links become plain text so the
// site never ships a dead link. Images are handled in remark-image-placeholders.mjs.

import { relative, sep } from "node:path";
import { visit } from "unist-util-visit";
import { resolveLink } from "./routes.mjs";

const isExternal = (href) => /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href);

export default function rehypePortfolioLinks({ contentDir }) {
  return (tree, file) => {
    if (!file.path) return;
    const source = relative(contentDir, file.path).split(sep).join("/");
    const inRepoDraft = source.endsWith("/README.md") && source.split("/").length === 3;

    visit(tree, "element", (node, index, parent) => {
      if (!parent || index === undefined) return;

      // Wide tables scroll inside their own box instead of the page.
      if (node.tagName === "table" && !parent.properties?.className?.includes?.("table-scroll")) {
        parent.children.splice(index, 1, {
          type: "element",
          tagName: "div",
          properties: { className: ["table-scroll"], tabIndex: 0, role: "region", ariaLabel: "Table" },
          children: [node],
        });
        return;
      }

      if (node.tagName === "a" && typeof node.properties?.href === "string") {
        const href = node.properties.href;
        if (isExternal(href)) {
          if (/^https?:/.test(href)) {
            node.properties.rel = ["noopener", "noreferrer"];
          }
          return;
        }
        const route = resolveLink(source, href);
        if (route) {
          node.properties.href = route;
          return;
        }
        // No page for it: keep the text, drop the link.
        parent.children.splice(index, 1, {
          type: "element",
          tagName: "span",
          properties: { className: ["unlinked"], title: inRepoDraft ? `${href} (created in the project repo)` : href },
          children: node.children,
        });
        return index;
      }

    });
  };
}
