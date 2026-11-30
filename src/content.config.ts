import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// Every Markdown file synced from the portfolio folder (see scripts/sync-content.mjs).
// The id keeps the original path, e.g. "rag/grounded-rag-abstention/GUIDELINE.md".
const docs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./content", generateId: ({ entry }) => entry }),
});

export const collections = { docs };
