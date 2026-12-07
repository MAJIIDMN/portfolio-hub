# Portfolio Hub

A static website for browsing 56 open-source-first portfolio project guides for Data Science, AI/ML and Web Engineering. Each project has a build guide and a draft README for its public repo. The site also covers the 6-month roadmap and the shared templates.

Built with [Astro](https://astro.build) and deployed on Vercel.

## What's on the site

| Route | Content | Source |
|---|---|---|
| `/` | All 56 projects, filterable by text, level, target role and roadmap core picks | `src/data/catalog.json` |
| `/projects/<category>/<slug>/` | The project's build guide | `content/<category>/<slug>/GUIDELINE.md` |
| `/projects/<category>/<slug>/readme/` | The project's draft README | `content/<category>/<slug>/README.md` |
| `/roadmap/` | 6-month build plan | `content/ROADMAP.md` |
| `/templates/`, `/templates/<name>/` | PRD, experiment log, model card, CV bullets, ... | `content/_templates/*.md` |

Relative links between Markdown files are rewritten to site routes at build time. Links to files that only exist once a project repo is built (for example `CONTRIBUTING.md`) render as plain text. Images under `docs/images/` render as a labelled placeholder. Either way, the site never ships a dead link or a broken image.

## Quickstart

Requires Node.js 22+ and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:4321
```

## Updating the content

The Markdown lives in a separate `portfolio` folder and gets copied into `content/` by a sync script. The script also pulls the project catalog (level, roles, weeks, tags, core picks) out of that folder's `index.html`.

```bash
pnpm sync                         # defaults to ../../portfolio
pnpm sync /path/to/portfolio      # or pass the folder explicitly
```

Commit the updated `content/` and `src/data/catalog.json`. Vercel builds from the repo, so it never needs the source folder.

## Checks

```bash
pnpm test           # route mapping unit tests
pnpm build          # static build into dist/
pnpm check:links    # fails on any broken internal link or anchor in dist/
```

## Project layout

```
content/                  synced Markdown (do not edit by hand; edit the source and re-sync)
scripts/sync-content.mjs  copies Markdown and extracts the catalog
scripts/check-links.mjs   link checker for the built site
src/lib/routes.mjs        source path -> site route mapping
src/lib/rehype-portfolio-links.mjs   rewrites links, wraps tables
src/lib/remark-image-placeholders.mjs  swaps unbuilt images for placeholders
src/pages/                routes
src/components/           project and document page shells
```

## License

Code is MIT licensed, see [LICENSE](./LICENSE).
