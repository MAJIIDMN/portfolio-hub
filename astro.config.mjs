// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import { fileURLToPath } from "node:url";
import rehypePortfolioLinks from "./src/lib/rehype-portfolio-links.mjs";
import remarkImagePlaceholders from "./src/lib/remark-image-placeholders.mjs";

const contentDir = fileURLToPath(new URL("./content", import.meta.url));

export default defineConfig({
  site: process.env.SITE_URL ?? "https://portfolio-hub-five-iota.vercel.app",
  trailingSlash: "always",
  markdown: {
    processor: unified({
      remarkPlugins: [remarkImagePlaceholders],
      rehypePlugins: [[rehypePortfolioLinks, { contentDir }]],
    }),
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
    },
  },
});
