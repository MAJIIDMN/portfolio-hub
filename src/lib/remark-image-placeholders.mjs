// Draft READMEs reference screenshots and charts (docs/images/*.png) that only exist
// once a project is built. Replace those images with a labelled placeholder before
// Astro tries to resolve them as assets.

import { visit } from "unist-util-visit";

const isRemote = (url) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url);

export default function remarkImagePlaceholders() {
  return (tree) => {
    visit(tree, "image", (node, index, parent) => {
      if (!parent || index === undefined || isRemote(node.url)) return;
      parent.children.splice(index, 1, {
        type: "emphasis",
        data: { hName: "span", hProperties: { className: ["img-placeholder"], role: "img", ariaLabel: `Image placeholder: ${node.url}` } },
        children: [
          { type: "emphasis", data: { hName: "span", hProperties: { className: ["img-placeholder-label"] } }, children: [{ type: "text", value: "Image added when the project is built" }] },
          { type: "inlineCode", value: node.url },
        ],
      });
      return index;
    });
  };
}
